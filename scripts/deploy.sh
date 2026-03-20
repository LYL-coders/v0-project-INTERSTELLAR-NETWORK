#!/bin/bash

# ============================================================
# INTERSTELLAR NETWORK TECHNOLOGY - 一键部署脚本
# 支持: Ubuntu/Debian, CentOS/RHEL/Alibaba Cloud Linux
# Node.js: v22.x (最新 LTS 稳定版)
# ============================================================

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# 配置变量
DOMAIN=""
EMAIL=""
APP_NAME="interstellar"
APP_PORT=3000
PROJECT_DIR="/var/www/${APP_NAME}"
PKG_MANAGER=""

# 打印函数
print_banner() {
    echo -e "${BLUE}"
    echo "╔═══════════════════════════════════════════════════════════╗"
    echo "║     INTERSTELLAR NETWORK TECHNOLOGY - 一键部署脚本        ║"
    echo "║     支持: Ubuntu/Debian/CentOS/RHEL/Alibaba Cloud Linux   ║"
    echo "╚═══════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
}

print_step() {
    echo -e "\n${GREEN}[STEP]${NC} $1"
}

print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

# 检测操作系统和包管理器
detect_os() {
    print_step "检测操作系统..."
    
    if [ -f /etc/os-release ]; then
        . /etc/os-release
        OS=$ID
        OS_NAME=$PRETTY_NAME
    elif [ -f /etc/redhat-release ]; then
        OS="centos"
        OS_NAME=$(cat /etc/redhat-release)
    elif [ -f /etc/debian_version ]; then
        OS="debian"
        OS_NAME="Debian $(cat /etc/debian_version)"
    else
        OS=$(uname -s)
        OS_NAME=$OS
    fi
    
    # 检测包管理器
    if command -v dnf &> /dev/null; then
        PKG_MANAGER="dnf"
    elif command -v yum &> /dev/null; then
        PKG_MANAGER="yum"
    elif command -v apt-get &> /dev/null; then
        PKG_MANAGER="apt"
    else
        print_error "无法识别的包管理器，请手动安装"
        exit 1
    fi
    
    print_info "操作系统: ${OS_NAME}"
    print_info "包管理器: ${PKG_MANAGER}"
}

# 检查 root 权限
check_root() {
    if [ "$EUID" -ne 0 ]; then
        print_error "请使用 root 用户或 sudo 运行此脚本"
        echo "运行命令: sudo ./deploy.sh"
        exit 1
    fi
}

# 获取用户配置
get_config() {
    print_step "配置信息"
    echo ""
    
    read -p "请输入您的域名 (如 example.com): " DOMAIN
    if [ -z "$DOMAIN" ]; then
        print_error "域名不能为空"
        exit 1
    fi
    
    read -p "请输入您的邮箱 (用于 SSL 证书): " EMAIL
    if [ -z "$EMAIL" ]; then
        print_error "邮箱不能为空"
        exit 1
    fi
    
    read -p "请输入 Git 仓库地址 (留空则跳过克隆): " GIT_URL
    
    echo ""
    print_info "配置确认:"
    print_info "  域名: ${DOMAIN}"
    print_info "  邮箱: ${EMAIL}"
    print_info "  应用名: ${APP_NAME}"
    print_info "  项目目录: ${PROJECT_DIR}"
    print_info "  Git 仓库: ${GIT_URL:-无}"
    echo ""
    
    read -p "确认以上配置? (y/n): " CONFIRM
    if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
        print_warn "已取消部署"
        exit 0
    fi
}

# 更新系统
update_system() {
    print_step "更新系统包..."
    
    case $PKG_MANAGER in
        apt)
            apt-get update -y
            apt-get upgrade -y
            ;;
        yum|dnf)
            $PKG_MANAGER update -y
            ;;
    esac
    
    print_success "系统更新完成"
}

# 安装基础依赖
install_dependencies() {
    print_step "安装基础依赖..."
    
    case $PKG_MANAGER in
        apt)
            apt-get install -y curl wget git build-essential ca-certificates gnupg
            ;;
        yum|dnf)
            $PKG_MANAGER install -y curl wget git gcc gcc-c++ make ca-certificates
            ;;
    esac
    
    print_success "基础依赖安装完成"
}

# 安装 Node.js v22.x
install_nodejs() {
    print_step "安装 Node.js v22.x (最新 LTS 稳定版)..."
    
    # 检查是否已安装
    if command -v node &> /dev/null; then
        CURRENT_VERSION=$(node -v)
        print_info "检测到已安装 Node.js: ${CURRENT_VERSION}"
        
        # 检查版本是否为 v22
        if [[ $CURRENT_VERSION == v22* ]]; then
            print_info "已是 v22.x 版本，跳过安装"
            return
        fi
        
        read -p "是否升级到 Node.js v22.x? (y/n): " UPGRADE
        if [ "$UPGRADE" != "y" ] && [ "$UPGRADE" != "Y" ]; then
            print_info "跳过 Node.js 升级"
            return
        fi
    fi
    
    case $PKG_MANAGER in
        apt)
            # 清理旧版本
            apt-get remove -y nodejs npm 2>/dev/null || true
            
            # 安装 NodeSource 仓库
            curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
            apt-get install -y nodejs
            ;;
        yum|dnf)
            # 清理旧版本
            $PKG_MANAGER remove -y nodejs npm 2>/dev/null || true
            
            # 安装 NodeSource 仓库
            curl -fsSL https://rpm.nodesource.com/setup_22.x | bash -
            $PKG_MANAGER install -y nodejs
            ;;
    esac
    
    # 验证安装
    NODE_VERSION=$(node -v)
    NPM_VERSION=$(npm -v)
    print_success "Node.js ${NODE_VERSION} 安装完成"
    print_success "npm ${NPM_VERSION} 安装完成"
}

# 安装 pnpm
install_pnpm() {
    print_step "安装 pnpm..."
    
    npm install -g pnpm
    PNPM_VERSION=$(pnpm -v)
    print_success "pnpm ${PNPM_VERSION} 安装完成"
}

# 安装 PM2
install_pm2() {
    print_step "安装 PM2 进程管理器..."
    
    npm install -g pm2
    PM2_VERSION=$(pm2 -v)
    print_success "PM2 ${PM2_VERSION} 安装完成"
}

# 安装 Nginx
install_nginx() {
    print_step "安装 Nginx..."
    
    case $PKG_MANAGER in
        apt)
            apt-get install -y nginx
            ;;
        yum|dnf)
            $PKG_MANAGER install -y nginx
            ;;
    esac
    
    systemctl enable nginx
    systemctl start nginx
    
    print_success "Nginx 安装并启动完成"
}

# 安装 Certbot
install_certbot() {
    print_step "安装 Certbot (SSL 证书工具)..."
    
    case $PKG_MANAGER in
        apt)
            apt-get install -y certbot python3-certbot-nginx
            ;;
        yum|dnf)
            # 安装 EPEL 仓库
            $PKG_MANAGER install -y epel-release 2>/dev/null || true
            $PKG_MANAGER install -y certbot python3-certbot-nginx
            ;;
    esac
    
    print_success "Certbot 安装完成"
}

# 设置项目
setup_project() {
    print_step "设置项目目录..."
    
    mkdir -p ${PROJECT_DIR}
    
    if [ -n "$GIT_URL" ]; then
        print_info "从 Git 克隆项目..."
        
        if [ -d "${PROJECT_DIR}/.git" ]; then
            print_warn "项目目录已存在，执行 git pull..."
            cd ${PROJECT_DIR}
            git pull
        else
            rm -rf ${PROJECT_DIR}/*
            git clone ${GIT_URL} ${PROJECT_DIR}
        fi
        
        cd ${PROJECT_DIR}
        
        print_info "安装项目依赖..."
        pnpm install
        
        print_info "构建生产版本..."
        pnpm build
        
        print_success "项目构建完成"
    else
        print_warn "未提供 Git 仓库地址"
        print_info "请手动将项目文件上传到: ${PROJECT_DIR}"
        print_info "上传后执行以下命令:"
        echo "  cd ${PROJECT_DIR}"
        echo "  pnpm install"
        echo "  pnpm build"
        echo "  pm2 start npm --name '${APP_NAME}' -- start"
    fi
}

# 配置 Nginx
configure_nginx() {
    print_step "配置 Nginx..."
    
    # 确定配置文件位置
    if [ -d "/etc/nginx/sites-available" ]; then
        NGINX_CONF="/etc/nginx/sites-available/${APP_NAME}"
        NGINX_ENABLED="/etc/nginx/sites-enabled/${APP_NAME}"
    else
        NGINX_CONF="/etc/nginx/conf.d/${APP_NAME}.conf"
        NGINX_ENABLED=""
    fi
    
    # 创建配置文件
    cat > ${NGINX_CONF} << EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:${APP_PORT};
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
        proxy_read_timeout 86400;
    }

    # 静态资源缓存
    location /_next/static {
        proxy_pass http://127.0.0.1:${APP_PORT};
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml application/javascript application/json;
}
EOF

    # 如果使用 sites-available/sites-enabled 结构
    if [ -n "$NGINX_ENABLED" ]; then
        ln -sf ${NGINX_CONF} ${NGINX_ENABLED}
        rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true
    fi
    
    # 删除默认配置
    rm -f /etc/nginx/conf.d/default.conf 2>/dev/null || true
    
    # 测试配置
    nginx -t
    
    # 重载 Nginx
    systemctl reload nginx
    
    print_success "Nginx 配置完成"
}

# 配置防火墙
configure_firewall() {
    print_step "配置防火墙..."
    
    case $PKG_MANAGER in
        apt)
            if command -v ufw &> /dev/null; then
                ufw allow ssh
                ufw allow http
                ufw allow https
                echo "y" | ufw enable
                print_success "UFW 防火墙配置完成"
            fi
            ;;
        yum|dnf)
            if command -v firewall-cmd &> /dev/null; then
                systemctl start firewalld 2>/dev/null || true
                systemctl enable firewalld 2>/dev/null || true
                firewall-cmd --permanent --add-service=ssh
                firewall-cmd --permanent --add-service=http
                firewall-cmd --permanent --add-service=https
                firewall-cmd --reload
                print_success "Firewalld 防火墙配置完成"
            else
                print_warn "未检测到防火墙，跳过配置"
            fi
            ;;
    esac
}

# 启动应用
start_app() {
    print_step "启动应用..."
    
    if [ ! -f "${PROJECT_DIR}/package.json" ]; then
        print_warn "项目文件不存在，跳过启动"
        return
    fi
    
    cd ${PROJECT_DIR}
    
    # 检查是否已构建
    if [ ! -d "${PROJECT_DIR}/.next" ]; then
        print_warn "项目未构建，跳过启动"
        return
    fi
    
    # 停止现有进程
    pm2 delete ${APP_NAME} 2>/dev/null || true
    
    # 启动应用
    pm2 start npm --name "${APP_NAME}" -- start
    
    # 保存 PM2 进程列表
    pm2 save
    
    # 设置开机自启
    pm2 startup
    
    print_success "应用启动完成"
}

# 配置 SSL
setup_ssl() {
    print_step "配置 SSL 证书..."
    
    print_warn "请确保域名 ${DOMAIN} 已解析到此服务器 IP"
    read -p "域名已解析完成? (y/n): " DNS_READY
    
    if [ "$DNS_READY" = "y" ] || [ "$DNS_READY" = "Y" ]; then
        certbot --nginx -d ${DOMAIN} -d www.${DOMAIN} \
            --non-interactive --agree-tos -m ${EMAIL} --redirect
        
        # 设置自动续期定时任务
        if [ ! -f /etc/cron.d/certbot-renew ]; then
            echo "0 3 * * * root certbot renew --quiet --post-hook 'systemctl reload nginx'" > /etc/cron.d/certbot-renew
        fi
        
        print_success "SSL 证书配置完成"
    else
        print_warn "跳过 SSL 配置"
        print_info "稍后可运行以下命令配置 SSL:"
        echo "  certbot --nginx -d ${DOMAIN} -d www.${DOMAIN} -m ${EMAIL}"
    fi
}

# 打印完成信息
print_summary() {
    echo ""
    echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║                    部署完成!                              ║${NC}"
    echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}网站地址:${NC} https://${DOMAIN}"
    echo -e "${BLUE}项目目录:${NC} ${PROJECT_DIR}"
    echo ""
    echo -e "${BLUE}常用命令:${NC}"
    echo "  pm2 list                    - 查看运行状态"
    echo "  pm2 logs ${APP_NAME}        - 查看日志"
    echo "  pm2 restart ${APP_NAME}     - 重启应用"
    echo "  pm2 stop ${APP_NAME}        - 停止应用"
    echo "  certbot renew               - 续期 SSL 证书"
    echo ""
    echo -e "${BLUE}更新部署:${NC}"
    echo "  cd ${PROJECT_DIR}"
    echo "  git pull"
    echo "  pnpm install"
    echo "  pnpm build"
    echo "  pm2 restart ${APP_NAME}"
    echo ""
    echo -e "${BLUE}Node.js 版本:${NC} $(node -v)"
    echo -e "${BLUE}pnpm 版本:${NC} $(pnpm -v)"
    echo -e "${BLUE}PM2 版本:${NC} $(pm2 -v)"
    echo ""
}

# 主函数
main() {
    clear
    print_banner
    detect_os
    check_root
    get_config
    
    update_system
    install_dependencies
    install_nodejs
    install_pnpm
    install_pm2
    install_nginx
    install_certbot
    setup_project
    configure_nginx
    configure_firewall
    start_app
    setup_ssl
    
    print_summary
}

# 运行
main "$@"

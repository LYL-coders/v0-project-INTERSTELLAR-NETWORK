#!/bin/bash

# ============================================================
# INTERSTELLAR NETWORK TECHNOLOGY - One-Click Deploy Script
# Supports: Ubuntu 20.04/22.04/24.04, Debian 11/12
# Node.js: v22.x (Latest LTS)
# ============================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration - MODIFY THESE
DOMAIN=""
EMAIL=""
APP_NAME="interstellar"
APP_PORT=3000
PROJECT_DIR="/var/www/${APP_NAME}"

# Functions
print_banner() {
    echo -e "${BLUE}"
    echo "╔═══════════════════════════════════════════════════════════╗"
    echo "║     INTERSTELLAR NETWORK TECHNOLOGY - Deploy Script       ║"
    echo "║              One-Click Server Deployment                  ║"
    echo "╚═══════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
}

print_step() {
    echo -e "${GREEN}[STEP]${NC} $1"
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

# Check if running as root
check_root() {
    if [ "$EUID" -ne 0 ]; then
        print_error "Please run this script as root or with sudo"
        exit 1
    fi
}

# Get user input
get_config() {
    print_step "Configuration Setup"
    echo ""
    
    read -p "Enter your domain name (e.g., example.com): " DOMAIN
    if [ -z "$DOMAIN" ]; then
        print_error "Domain name is required"
        exit 1
    fi
    
    read -p "Enter your email for SSL certificate: " EMAIL
    if [ -z "$EMAIL" ]; then
        print_error "Email is required for SSL certificate"
        exit 1
    fi
    
    read -p "Enter project Git URL (or press Enter to skip if files exist): " GIT_URL
    
    echo ""
    print_info "Configuration:"
    print_info "  Domain: ${DOMAIN}"
    print_info "  Email: ${EMAIL}"
    print_info "  App Name: ${APP_NAME}"
    print_info "  Project Dir: ${PROJECT_DIR}"
    echo ""
    
    read -p "Continue with these settings? (y/n): " CONFIRM
    if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
        print_warn "Deployment cancelled"
        exit 0
    fi
}

# Update system
update_system() {
    print_step "Updating system packages..."
    apt-get update -y
    apt-get upgrade -y
    print_success "System updated"
}

# Install Node.js v22.x (Latest LTS)
install_nodejs() {
    print_step "Installing Node.js v22.x (Latest LTS)..."
    
    # Remove old Node.js if exists
    apt-get remove -y nodejs npm 2>/dev/null || true
    
    # Install Node.js v22.x
    curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
    apt-get install -y nodejs
    
    # Verify installation
    NODE_VERSION=$(node -v)
    NPM_VERSION=$(npm -v)
    print_success "Node.js ${NODE_VERSION} installed"
    print_success "npm ${NPM_VERSION} installed"
    
    # Install pnpm globally
    npm install -g pnpm
    PNPM_VERSION=$(pnpm -v)
    print_success "pnpm ${PNPM_VERSION} installed"
}

# Install PM2
install_pm2() {
    print_step "Installing PM2 process manager..."
    npm install -g pm2
    print_success "PM2 installed"
}

# Install Nginx
install_nginx() {
    print_step "Installing Nginx..."
    apt-get install -y nginx
    systemctl enable nginx
    systemctl start nginx
    print_success "Nginx installed and started"
}

# Install Certbot
install_certbot() {
    print_step "Installing Certbot for SSL..."
    apt-get install -y certbot python3-certbot-nginx
    print_success "Certbot installed"
}

# Setup project
setup_project() {
    print_step "Setting up project..."
    
    # Create directory
    mkdir -p ${PROJECT_DIR}
    
    if [ -n "$GIT_URL" ]; then
        # Clone from Git
        print_info "Cloning from Git repository..."
        git clone ${GIT_URL} ${PROJECT_DIR}
    else
        print_warn "No Git URL provided. Please copy your project files to ${PROJECT_DIR}"
        print_info "After copying files, run: cd ${PROJECT_DIR} && pnpm install && pnpm build"
        return
    fi
    
    cd ${PROJECT_DIR}
    
    # Install dependencies
    print_info "Installing dependencies..."
    pnpm install
    
    # Build project
    print_info "Building project..."
    pnpm build
    
    print_success "Project setup complete"
}

# Configure Nginx
configure_nginx() {
    print_step "Configuring Nginx..."
    
    # Create Nginx config
    cat > /etc/nginx/sites-available/${APP_NAME} << EOF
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

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml application/javascript;
    gzip_disable "MSIE [1-6]\.";
}
EOF

    # Enable site
    ln -sf /etc/nginx/sites-available/${APP_NAME} /etc/nginx/sites-enabled/
    
    # Remove default site if exists
    rm -f /etc/nginx/sites-enabled/default
    
    # Test Nginx config
    nginx -t
    
    # Reload Nginx
    systemctl reload nginx
    
    print_success "Nginx configured"
}

# Setup SSL
setup_ssl() {
    print_step "Setting up SSL certificate..."
    
    # Get SSL certificate
    certbot --nginx -d ${DOMAIN} -d www.${DOMAIN} --non-interactive --agree-tos -m ${EMAIL}
    
    # Setup auto-renewal
    systemctl enable certbot.timer
    systemctl start certbot.timer
    
    print_success "SSL certificate installed"
}

# Start application
start_app() {
    print_step "Starting application with PM2..."
    
    cd ${PROJECT_DIR}
    
    # Stop existing app if running
    pm2 delete ${APP_NAME} 2>/dev/null || true
    
    # Start app
    pm2 start npm --name "${APP_NAME}" -- start
    
    # Save PM2 process list
    pm2 save
    
    # Setup PM2 startup
    pm2 startup systemd -u root --hp /root
    
    print_success "Application started"
}

# Configure firewall
configure_firewall() {
    print_step "Configuring firewall..."
    
    # Install ufw if not exists
    apt-get install -y ufw
    
    # Allow SSH, HTTP, HTTPS
    ufw allow ssh
    ufw allow http
    ufw allow https
    
    # Enable firewall
    echo "y" | ufw enable
    
    print_success "Firewall configured"
}

# Print summary
print_summary() {
    echo ""
    echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║              DEPLOYMENT COMPLETE!                         ║${NC}"
    echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}Website URL:${NC} https://${DOMAIN}"
    echo ""
    echo -e "${BLUE}Useful Commands:${NC}"
    echo "  pm2 list                    - View running apps"
    echo "  pm2 logs ${APP_NAME}        - View app logs"
    echo "  pm2 restart ${APP_NAME}     - Restart app"
    echo "  pm2 stop ${APP_NAME}        - Stop app"
    echo "  sudo certbot renew          - Renew SSL certificate"
    echo ""
    echo -e "${BLUE}Project Location:${NC} ${PROJECT_DIR}"
    echo ""
    echo -e "${YELLOW}Note: DNS records must point to this server's IP address${NC}"
    echo ""
}

# Main execution
main() {
    print_banner
    check_root
    get_config
    update_system
    install_nodejs
    install_pm2
    install_nginx
    install_certbot
    setup_project
    configure_nginx
    configure_firewall
    
    # Only setup SSL if project is ready
    if [ -d "${PROJECT_DIR}/node_modules" ]; then
        start_app
        setup_ssl
    else
        print_warn "Project not built. After setting up project files, run:"
        echo "  cd ${PROJECT_DIR}"
        echo "  pnpm install && pnpm build"
        echo "  pm2 start npm --name '${APP_NAME}' -- start"
        echo "  sudo certbot --nginx -d ${DOMAIN} -d www.${DOMAIN}"
    fi
    
    print_summary
}

# Run main function
main "$@"

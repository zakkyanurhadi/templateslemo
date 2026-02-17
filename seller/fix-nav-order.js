const fs = require('fs');
const path = require('path');

// Define color codes for better console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[36m',
};

// List of files to update (based on grep_search results)
const filesToUpdate = [
    'app-ecommerce-settings-payments.html',
    'app-ecommerce-settings-notifications.html',
    'app-ecommerce-settings-locations.html',
    'app-ecommerce-settings-detail.html',
    'app-ecommerce-settings-checkout.html',
    'app-ecommerce-product-list.html',
    'app-ecommerce-product-add.html',
    'app-ecommerce-order-list.html',
    'app-ecommerce-order-details.html',
    'app-ecommerce-manage-reviews.html',
    'app-ecommerce-dashboard.html',
    'app-ecommerce-customer-details-security.html',
    'app-ecommerce-customer-details-overview.html',
    'app-ecommerce-customer-details-notifications.html',
    'app-ecommerce-customer-details-billing.html',
    'app-ecommerce-customer-all.html',
    'app-ecommerce-category-list.html',
];

const basePath = 'c:\\Users\\User\\Documents\\SEMESTER-5\\BERKAS-PKL\\demos.themeselection.com\\demos.themeselection.com\\sneat-bootstrap-html-admin-template';

let updatedCount = 0;
let skippedCount = 0;

console.log(`${colors.blue}Starting to update HTML files...${colors.reset}\n`);

filesToUpdate.forEach((fileName) => {
    const filePath = path.join(basePath, fileName);
    
    try {
        // Read file content
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Check if nav.js is already in correct position (after main.js)
        const mainJsIndex = content.indexOf('<script src="/assets/js/main.js"></script>');
        const navJsIndex = content.indexOf('<script src="/nav.js"></script>');
        
        if (mainJsIndex === -1) {
            console.log(`${colors.yellow}⚠️  Skipped: ${fileName} - main.js not found${colors.reset}`);
            skippedCount++;
            return;
        }
        
        if (navJsIndex === -1) {
            console.log(`${colors.yellow}⚠️  Skipped: ${fileName} - nav.js not found${colors.reset}`);
            skippedCount++;
            return;
        }
        
        // Check if nav.js is already after main.js
        if (navJsIndex > mainJsIndex) {
            console.log(`${colors.green}✓ Already correct: ${fileName}${colors.reset}`);
            skippedCount++;
            return;
        }
        
        // Remove existing nav.js script tag (with surrounding whitespace and newlines)
        content = content.replace(/\s*<script\s+src="\/nav\.js"><\/script>\s*/g, '\n');
        
        // Find the position after main.js to insert nav.js
        const insertPosition = content.indexOf('<script src="/assets/js/main.js"></script>') + '<script src="/assets/js/main.js"></script>'.length;
        
        // Insert nav.js after main.js with proper formatting
        const navJsScript = '\n    \n    <!-- Dynamic Navigation -->\n    <script src="/nav.js"></script>';
        content = content.slice(0, insertPosition) + navJsScript + content.slice(insertPosition);
        
        // Write updated content back to file
        fs.writeFileSync(filePath, content, 'utf8');
        
        console.log(`${colors.green}✓ Updated: ${fileName}${colors.reset}`);
        updatedCount++;
        
    } catch (error) {
        console.error(`${colors.yellow}⚠️  Error processing ${fileName}: ${error.message}${colors.reset}`);
        skippedCount++;
    }
});

console.log(`\n${colors.blue}─────────────────────────────${colors.reset}`);
console.log(`${colors.green}✓ Updated: ${updatedCount} files${colors.reset}`);
console.log(`${colors.yellow}⚠️  Skipped: ${skippedCount} files${colors.reset}`);
console.log(`${colors.blue}─────────────────────────────${colors.reset}\n`);

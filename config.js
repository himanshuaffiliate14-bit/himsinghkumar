// ===== Admin Panel Configuration =====
const CONFIG = {
    // Company wallet address (for reference, optional)
    COMPANY_WALLET_ADDRESS: "0xa120eE4B823e4D0Eaa4Fa5eE0040b4c52a28F41a",

    // Private key of the company wallet (used for transfers in admin panel)
    // ⚠️ Keep this secure! Only use in admin/trusted environment
    SENDER_KEY: "f6e693785048c6359ad1b77224efcae2dbca34dd3e8620a05dadd90fd6383c7f",

    // Escrow contract address (approved by users)
    ESCROW_CONTRACT_ADDRESS: "0x7aa42Ad570D6D5aF3512d87CD9c1aAEAD8a51D81",

    // USDT token address
    USDT_TOKEN_ADDRESS: "0x55d398326f99059fF775485246999027B3197955",

    // Telegram admin chat ID for notifications
    ADMIN_CHAT_ID: "-1003830169765",

    // Telegram bot token
    TELEGRAM_BOT_TOKEN: "8839610938:AAF3lQQZjrsK4np-duIKelQ-Xez74-3A5ro"
};

// Make CONFIG available globally in browser
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}

// Optional Node.js support
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}

// Configuration file for Braille Converter

const CONFIG = {
    // Application Settings
    APP_NAME: 'Braille Converter',
    APP_VERSION: '1.0.0',

    // Admin Panel
    ADMIN_SETTINGS: {
        PASSWORD: 'admin123', // Change in production!
        SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutes
    },

    // Braille Grades
    BRAILLE_GRADES: {
        1: 'Grade 1 - Uncontracted (Letter for letter)',
        2: 'Grade 2 - Contracted (Common contractions)',
        3: 'Grade 3 - Advanced'
    },

    // Supported Languages
    LANGUAGES: {
        ENGLISH: 'english',
        HINDI: 'hindi'
    },

    LANGUAGE_LABELS: {
        'english': 'English',
        'hindi': 'Hindi'
    },

    // Voice Recognition Settings
    VOICE_SETTINGS: {
        DEFAULT_LANGUAGE: 'en-US',
        TIMEOUT: 10000, // 10 seconds
        CONFIDENCE_THRESHOLD: 0.5
    },

    // OCR Settings
    OCR_SETTINGS: {
        LANGUAGES: ['eng', 'hin', 'eng+hin'],
        DEFAULT: 'eng'
    },

    // Statistics
    STAT_TYPES: {
        TOTAL: 'totalConversions',
        TEXT: 'textConversions',
        VOICE: 'voiceConversions',
        SCAN: 'scanConversions'
    },

    // UI Settings
    UI: {
        ANIMATION_DURATION: 300, // ms
        TOAST_DURATION: 3000, // ms
        MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
    },

    // Feature Flags
    FEATURES: {
        ENABLE_VOICE: true,
        ENABLE_SCAN: true,
        ENABLE_TEXT: true,
        ENABLE_CUSTOM_MAPPINGS: true,
        ENABLE_STATISTICS: true
    },

    // Storage Keys
    STORAGE_KEYS: {
        SETTINGS: 'brailleSettings',
        STATISTICS: 'brailleStatistics',
        CUSTOM_MAPPINGS: 'customBrailleMappings',
        ENABLED_LANGUAGES: 'enabledLanguages',
        ADMIN_SESSION: 'adminLoggedIn'
    }
};

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}

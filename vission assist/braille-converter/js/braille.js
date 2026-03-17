// Braille Converter - Braille Translation Engine

class BrailleConverter {
    constructor() {
        this.settings = {
            grade: 2,
            includePunctuation: true,
            showCapitals: true,
            language: 'english',
            confidence: 0.5,
            voiceTimeout: 10
        };

        // Load settings from localStorage
        this.loadSettings();

        // Basic Braille mappings (Grade 1 - Letter by letter)
        this.englishGrade1Map = {
            'a': '⠁', 'b': '⠃', 'c': '⠉', 'd': '⠙', 'e': '⠑', 'f': '⠋', 'g': '⠛',
            'h': '⠓', 'i': '⠊', 'j': '⠚', 'k': '⠅', 'l': '⠇', 'm': '⠍', 'n': '⠝',
            'o': '⠕', 'p': '⠏', 'q': '⠟', 'r': '⠗', 's': '⠎', 't': '⠞', 'u': '⠥',
            'v': '⠧', 'w': '⠺', 'x': '⠭', 'y': '⠽', 'z': '⠵',
            'A': '⠠⠁', 'B': '⠠⠃', 'C': '⠠⠉', 'D': '⠠⠙', 'E': '⠠⠑', 'F': '⠠⠋',
            'G': '⠠⠛', 'H': '⠠⠓', 'I': '⠠⠊', 'J': '⠠⠚', 'K': '⠠⠅', 'L': '⠠⠇',
            'M': '⠠⠍', 'N': '⠠⠝', 'O': '⠠⠕', 'P': '⠠⠏', 'Q': '⠠⠟', 'R': '⠠⠗',
            'S': '⠠⠎', 'T': '⠠⠞', 'U': '⠠⠥', 'V': '⠠⠧', 'W': '⠠⠺', 'X': '⠠⠭',
            'Y': '⠠⠽', 'Z': '⠠⠵',
            '0': '⠚', '1': '⠂', '2': '⠆', '3': '⠒', '4': '⠲', '5': '⠢', '6': '⠖', '7': '⠶', '8': '⠦', '9': '⠔',
            '.': '⠲', ',': '⠂', '!': '⠮', '?': '⠦', ';': '⠆', ':': '⠒', "'": '⠄', '"': '⠃',
            '-': '⠤', '(': '⠰', ')': '⠱', '/': '⠸', '&': '⠿', '$': '⠩', '+': '⠖', '=': '⠐',
            ' ': ' '
        };

        // Grade 2 Contractions (Common contractions)
        this.englishGrade2Contractions = {
            'and': '⠯',
            'the': '⠮',
            'for': '⠿',
            'of': '⠧',
            'with': '⠾',
            'in': '⠬',
            'you': '⠽',
            'said': '⠌',
            'are': '⠜',
            'there': '⠂',
            'but': '⠃',
            'not': '⠝',
            'that': '⠹',
            'from': '⠣',
            'all': '⠁',
            'have': '⠓',
            'this': '⠮',
            'will': '⠺',
            'one': '⠕',
            'about': '⠁',
            'would': '⠺',
            'can': '⠉',
            'your': '⠽',
            'what': '⠩',
            'some': '⠎',
            'know': '⠅',
            'time': '⠞',
            'people': '⠏',
            'make': '⠍',
            'their': '⠮',
            'these': '⠮',
            'him': '⠓',
            'his': '⠓',
            'her': '⠓',
            'into': '⠬',
            'could': '⠉',
            'which': '⠾',
            'she': '⠩',
            'because': '⠃',
            'way': '⠺',
            'who': '⠓',
            'before': '⠃',
            'after': '⠁',
            'just': '⠚',
            'over': '⠕',
            'think': '⠮',
            'right': '⠗',
            'such': '⠎',
            'good': '⠛',
            'work': '⠺',
        };

        // Hindi to Braille mapping - Correct Bharati Braille Standard
        this.hindiGrade1Map = {
            // Hindi Independent Vowels (Swaras) - 12 vowels
            'अ': '⠁', 'आ': '⠜', 'इ': '⠊', 'ई': '⠬', 'उ': '⠥', 'ऊ': '⠔',
            'ऋ': '⠱', 'ऌ': '⠻', 'ए': '⠑', 'ऐ': '⠿', 'ओ': '⠕', 'औ': '⠧',

            // Hindi Consonants - K series (5 letters)
            'क': '⠅', 'ख': '⠨', 'ग': '⠛', 'घ': '⠣', 'ङ': '⠝',

            // CH series (5 letters)
            'च': '⠉', 'छ': '⠘', 'ज': '⠚', 'झ': '⠵', 'ञ': '⠮',

            // T series - Retroflex/Mooldhantya (5 letters)
            'ट': '⠞', 'ठ': '⠟', 'ड': '⠙', 'ढ': '⠐', 'ण': '⠦',

            // T series - Dental/Dantya (5 letters)
            'त': '⠤', 'थ': '⠫', 'द': '⠙', 'ध': '⠓', 'न': '⠝',

            // P series (5 letters)
            'प': '⠏', 'फ': '⠪', 'ब': '⠃', 'भ': '⠡', 'म': '⠍',

            // Y series - Semi-vowels (4 letters)
            'य': '⠽', 'र': '⠗', 'ल': '⠇', 'व': '⠧',

            // S series - Sibilants (4 letters)
            'श': '⠱', 'ष': '⠩', 'स': '⠎', 'ह': '⠓',

            // Diacritical marks (Matras) - Vowel signs following consonants
            'ा': '⠜', 'ि': '⠊', 'ी': '⠬', 'ु': '⠥', 'ू': '⠔',
            'ृ': '⠱', 'ॄ': '⠻', 'े': '⠑', 'ै': '⠿', 'ो': '⠕', 'ौ': '⠧',

            // Additional vowel
            'ॅ': '⠜',

            // Special marks
            'ः': '⠓', 'ँ': '⠁⠂', 'ं': '⠁⠂', '्': '', 'ॉ': '⠕',

            // Devanagari numbers (0-9)
            '०': '⠚', '१': '⠂', '२': '⠆', '३': '⠒', '४': '⠲',
            '५': '⠢', '६': '⠖', '७': '⠶', '८': '⠦', '९': '⠔',

            // Common Devanagari Punctuation
            '।': '⠲', '॥': '⠲⠲', 'ॐ': '⠕',

            // Standard punctuation
            '.': '⠲', ',': '⠂', '!': '⠮', '?': '⠖',
            ':': '⠒', ';': '⠆', '"': '⠃', "'": '⠄', '-': '⠤',
            '(': '⠰', ')': '⠱', '/': '⠸', '&': '⠿', '=': '⠐',

            // Spaces and line breaks
            ' ': ' ', '\n': ' ', '\t': ' '
        };

        // Hindi Conjuncts (Ligatures) - Combined consonants with halant
        this.hindiConjuncts = {
            // Common conjuncts with halant
            '्य': '⠽', '्र': '⠗', '्ब': '⠃', '्ट': '⠞', '्ङ': '⠝',
            'क्ष': '⠅⠩', 'त्र': '⠤⠗', 'ज्ञ': '⠚⠝', 'श्र': '⠱⠗', 'ष्ठ': '⠩⠟',
            'न्द': '⠝⠙', 'न्त': '⠝⠤', 'न्य': '⠝⠽', 'ड्ड': '⠘⠘', 'ल्ल': '⠇⠇',
            'म्म': '⠍⠍', 'पद्द': '⠏⠙⠙', 'प्त': '⠏⠤', 'द्ध': '⠙⠓', 'ध्य': '⠓⠽',
            'ठ्ठ': '⠟⠟', 'त्त': '⠤⠤', 'त्य': '⠤⠽', 'त्ह': '⠤⠓', 'त्स': '⠤⠎',
            'स्त': '⠎⠤', 'स्प': '⠎⠏', 'स्व': '⠎⠧', 'स्य': '⠎⠽', 'स्र': '⠎⠗',
            'स्म': '⠎⠍', 'स्क': '⠎⠅', 'स्थ': '⠎⠫', 'ष्य': '⠩⠽', 'ज्य': '⠚⠽',
            'ज्ज': '⠚⠚', 'ड्य': '⠘⠽', 'ण्ड': '⠦⠙', 'ण्य': '⠦⠽', 'म्बा': '⠍⠃⠜',
            'म्ब': '⠍⠃', 'म्य': '⠍⠽', 'भ्य': '⠡⠽', 'भ्र': '⠡⠗', 'य्य': '⠽⠽',
            'र्य': '⠗⠽', 'र्द': '⠗⠙', 'र्थ': '⠗⠫', 'र्म': '⠗⠍', 'र्छ': '⠗⠘',
            'र्ग': '⠗⠛', 'र्ज': '⠗⠚', 'ख्य': '⠨⠽', 'ग्य': '⠛⠽', 'ग्र': '⠛⠗',
            'घ्य': '⠣⠽', 'च्य': '⠉⠽', 'छ्य': '⠘⠽', 'छ्छ': '⠘⠘', 'ज्झ': '⠚⠵'
        };

        this.statistics = {
            totalConversions: 0,
            textConversions: 0,
            voiceConversions: 0,
            scanConversions: 0
        };

        this.loadStatistics();
    }

    // Convert text to Braille
    convertToBlaille(text, language = 'english', grade = 2) {
        if (!text || text.trim().length === 0) {
            return '';
        }

        text = text.trim();

        if (language === 'hindi') {
            return this.convertHindiToBlaille(text);
        } else {
            return this.convertEnglishToBlaille(text, grade);
        }
    }

    // English to Blaille conversion
    convertEnglishToBlaille(text, grade = 2) {
        let result = '';
        let words = text.split(/(\s+)/);

        for (let word of words) {
            if (word.match(/\s+/)) {
                result += word;
                continue;
            }

            if (grade === 2 && word.toLowerCase() in this.englishGrade2Contractions) {
                result += this.englishGrade2Contractions[word.toLowerCase()];
            } else {
                let brailleWord = '';
                for (let char of word) {
                    if (char in this.englishGrade1Map) {
                        brailleWord += this.englishGrade1Map[char];
                    } else {
                        // For unknown characters, use placeholder
                        brailleWord += char;
                    }
                }
                result += brailleWord;
            }
        }

        return result;
    }

    // Hindi to Braille conversion - With conjunct support
    convertHindiToBlaille(text) {
        let result = '';
        let i = 0;

        while (i < text.length) {
            let matched = false;

            // Try to match longer conjuncts first (4 chars)
            if (i + 3 < text.length) {
                let fourChar = text.substring(i, i + 4);
                if (fourChar in this.hindiConjuncts) {
                    result += this.hindiConjuncts[fourChar];
                    i += 4;
                    matched = true;
                }
            }

            // Try 3-character conjuncts
            if (!matched && i + 2 < text.length) {
                let threeChar = text.substring(i, i + 3);
                if (threeChar in this.hindiConjuncts) {
                    result += this.hindiConjuncts[threeChar];
                    i += 3;
                    matched = true;
                }
            }

            // Try 2-character conjuncts
            if (!matched && i + 1 < text.length) {
                let twoChar = text.substring(i, i + 2);
                if (twoChar in this.hindiConjuncts) {
                    result += this.hindiConjuncts[twoChar];
                    i += 2;
                    matched = true;
                }
            }

            // Single character conversion
            if (!matched) {
                let char = text[i];
                if (char in this.hindiGrade1Map) {
                    result += this.hindiGrade1Map[char];
                } else {
                    result += char;
                }
                i += 1;
            }
        }

        return result;
    }

    // Save settings
    saveSettings() {
        localStorage.setItem('brailleSettings', JSON.stringify(this.settings));
    }

    // Load settings
    loadSettings() {
        const saved = localStorage.getItem('brailleSettings');
        if (saved) {
            this.settings = JSON.parse(saved);
        }
    }

    // Save statistics
    saveStatistics() {
        localStorage.setItem('brailleStatistics', JSON.stringify(this.statistics));
    }

    // Load statistics
    loadStatistics() {
        const saved = localStorage.getItem('brailleStatistics');
        if (saved) {
            this.statistics = JSON.parse(saved);
        }
    }

    // Increment conversion count
    incrementConversion(type) {
        this.statistics.totalConversions++;
        this.statistics[type]++;
        this.saveStatistics();
    }

    // Get statistics
    getStatistics() {
        return { ...this.statistics };
    }

    // Clear statistics
    clearStatistics() {
        this.statistics = {
            totalConversions: 0,
            textConversions: 0,
            voiceConversions: 0,
            scanConversions: 0
        };
        this.saveStatistics();
    }
}

// Initialize global converter
const converter = new BrailleConverter();

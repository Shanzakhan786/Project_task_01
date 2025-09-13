const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.post('/convert', (req, res) => {
    const { prompt } = req.body;
    
    // Convert plain text to structured JSON
    const structuredPrompt = {
        context: {
            platform: detectPlatform(prompt),
            timestamp: new Date().toISOString(),
            type: "prompt_enhancement",
            version: "2.0"
        },
        input: {
            original_prompt: prompt,
            language: detectLanguage(prompt),
            word_count: countWords(prompt),
            char_count: prompt.length
        },
        analysis: {
            intent: analyzeIntent(prompt),
            complexity: analyzeComplexity(prompt),
            tone: analyzeTone(prompt)
        },
        requirements: {
            expected_output_format: inferOutputFormat(prompt),
            constraints: extractConstraints(prompt),
            dependencies: extractDependencies(prompt)
        },
        metadata: {
            keywords: extractKeywords(prompt),
            entities: extractEntities(prompt),
            categories: categorizePrompt(prompt)
        },
        enhancement: {
            suggestions: generateSuggestions(prompt),
            examples: findRelevantExamples(prompt),
            best_practices: extractBestPractices(prompt)
        }
    };
    
    res.json(structuredPrompt);
});

// Helper functions
function detectPlatform(prompt) {
    // Simple platform detection based on keywords
    if (prompt.toLowerCase().includes('chatgpt')) return 'ChatGPT';
    if (prompt.toLowerCase().includes('claude')) return 'Claude';
    if (prompt.toLowerCase().includes('gemini')) return 'Gemini';
    return 'Unknown';
}

function detectLanguage(prompt) {
    return 'English'; // Basic implementation
}

function inferOutputFormat(prompt) {
    const formats = ['text', 'code', 'list', 'json'];
    for (const format of formats) {
        if (prompt.toLowerCase().includes(format)) return format;
    }
    return 'text';
}

function extractConstraints(prompt) {
    const constraints = [];
    if (prompt.toLowerCase().includes('must')) constraints.push('Required elements present');
    if (prompt.toLowerCase().includes('only')) constraints.push('Exclusivity constraints');
    return constraints;
}

function countWords(prompt) {
    return prompt.trim().split(/\s+/).length;
}

function analyzeIntent(prompt) {
    const intents = {
        creation: ['create', 'build', 'develop', 'implement'],
        analysis: ['analyze', 'examine', 'investigate'],
        transformation: ['convert', 'transform', 'change'],
        automation: ['automate', 'schedule', 'streamline']
    };

    for (const [intent, keywords] of Object.entries(intents)) {
        if (keywords.some(keyword => prompt.toLowerCase().includes(keyword))) {
            return intent;
        }
    }
    return 'general';
}

function analyzeComplexity(prompt) {
    const words = prompt.split(/\s+/).length;
    if (words < 10) return 'simple';
    if (words < 30) return 'moderate';
    return 'complex';
}

function analyzeTone(prompt) {
    const tones = {
        technical: ['implement', 'function', 'system', 'api'],
        business: ['stakeholder', 'client', 'revenue', 'market'],
        casual: ['like', 'maybe', 'kind of', 'pretty'],
        formal: ['shall', 'must', 'require', 'ensure']
    };

    for (const [tone, keywords] of Object.entries(tones)) {
        if (keywords.some(keyword => prompt.toLowerCase().includes(keyword))) {
            return tone;
        }
    }
    return 'neutral';
}

function extractDependencies(prompt) {
    const dependencies = [];
    const techs = {
        'ChatGPT': ['chatgpt', 'gpt-3', 'gpt-4'],
        'Node.js': ['node', 'npm', 'express'],
        'Python': ['python', 'pip', 'django'],
        'Database': ['sql', 'mongodb', 'database'],
        'API': ['api', 'rest', 'endpoint']
    };

    for (const [tech, keywords] of Object.entries(techs)) {
        if (keywords.some(keyword => prompt.toLowerCase().includes(keyword))) {
            dependencies.push(tech);
        }
    }
    return dependencies;
}

function extractEntities(prompt) {
    const entities = [];
    const patterns = {
        urls: /https?:\/\/[^\s]+/g,
        emails: /[\w.-]+@[\w.-]+\.\w+/g,
        numbers: /\b\d+\b/g,
        technicalTerms: /\b(API|SDK|CLI|UI|UX|HTML|CSS|JSON|XML)\b/g
    };

    for (const [type, pattern] of Object.entries(patterns)) {
        const matches = prompt.match(pattern) || [];
        if (matches.length > 0) {
            entities.push({ type, values: matches });
        }
    }
    return entities;
}

function categorizePrompt(prompt) {
    const categories = [];
    const categoryPatterns = {
        'Web Development': ['website', 'frontend', 'backend', 'api'],
        'Data Science': ['analysis', 'machine learning', 'data'],
        'AI/ML': ['artificial intelligence', 'machine learning', 'neural'],
        'DevOps': ['deployment', 'pipeline', 'ci/cd', 'docker'],
        'Security': ['security', 'authentication', 'encryption']
    };

    for (const [category, keywords] of Object.entries(categoryPatterns)) {
        if (keywords.some(keyword => prompt.toLowerCase().includes(keyword))) {
            categories.push(category);
        }
    }
    return categories;
}

function generateSuggestions(prompt) {
    const suggestions = [];
    const commonImprovements = {
        'Add Error Handling': !prompt.toLowerCase().includes('error'),
        'Consider Security': !prompt.toLowerCase().includes('security'),
        'Add Documentation': !prompt.toLowerCase().includes('document'),
        'Include Testing': !prompt.toLowerCase().includes('test')
    };

    for (const [suggestion, shouldAdd] of Object.entries(commonImprovements)) {
        if (shouldAdd) {
            suggestions.push(suggestion);
        }
    }
    return suggestions;
}

function findRelevantExamples(prompt) {
    const examples = [];
    const commonPatterns = {
        'API Integration': {
            pattern: ['api', 'integration', 'endpoint'],
            example: 'Implement REST API endpoint with authentication'
        },
        'Data Processing': {
            pattern: ['process', 'data', 'analysis'],
            example: 'Process and analyze customer feedback data'
        },
        'User Interface': {
            pattern: ['ui', 'interface', 'frontend'],
            example: 'Create responsive user interface with modern design'
        }
    };

    for (const [type, { pattern, example }] of Object.entries(commonPatterns)) {
        if (pattern.some(p => prompt.toLowerCase().includes(p))) {
            examples.push({ type, example });
        }
    }
    return examples;
}

function extractBestPractices(prompt) {
    const bestPractices = [];
    const practices = {
        'Input Validation': ['input', 'data', 'user'],
        'Error Handling': ['error', 'exception', 'fail'],
        'Security Measures': ['security', 'auth', 'protect'],
        'Performance Optimization': ['performance', 'speed', 'optimize'],
        'Code Documentation': ['document', 'comment', 'explain']
    };

    for (const [practice, keywords] of Object.entries(practices)) {
        if (keywords.some(keyword => prompt.toLowerCase().includes(keyword))) {
            bestPractices.push(practice);
        }
    }
    return bestPractices;
}

function extractKeywords(prompt) {
    // Enhanced keyword extraction with stop words filtering
    const stopWords = new Set(['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'with']);
    return prompt
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/)
        .filter(word => word.length > 3 && !stopWords.has(word))
        .reduce((unique, word) => {
            if (!unique.includes(word)) unique.push(word);
            return unique;
        }, []);
}

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

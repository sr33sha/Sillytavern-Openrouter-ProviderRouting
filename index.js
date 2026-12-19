import { eventSource, event_types } from '../../../../script.js';
import { oai_settings } from '../../../../scripts/openai.js';

const providerMap = {

    // GLM
    'z-ai/glm-5.3': [
        'Z.AI',
        'Novita',
        'Parasail'
    ],

    'z-ai/glm-5.2': [
        'Z.AI',
        'Novita',
        'Parasail'
    ],

    'z-ai/glm-5.1': [
        'Z.AI',
        'Fireworks',
        'Novita',
        'Parasail',
        'SiliconFlow'
    ],

    'z-ai/glm-4.7': [
        'Z.AI',
        'Novita',
        'Google'
    ],

    'z-ai/glm-4.6': [
        'Z.AI',
        'Novita',
    ],

    // Kimi
    'moonshotai/kimi-k3.1-pro': [
        'Moonshot AI'
    ],

    'moonshotai/kimi-k3': [
        'Moonshot AI',
        'Fireworks'
    ],

    'moonshotai/kimi-k2.7-code': [
        'Moonshot AI',
        'Parasail',
        'Novita',
    ],

    'moonshotai/kimi-k2.6': [
        'Moonshot AI',
        'Fireworks',
        'Novita',
        'Parasail',
        'SiliconFlow'
    ],

    'moonshotai/kimi-k2.5': [
        'Moonshot AI',
        'Novita',
        'SiliconFlow'
    ],

            // Gemini
    'google/gemini-3.8-flash': [
        'Google'
    ],

    'google/gemini-3.7-flash': [
        'Google'
    ],

    // Gemini 4 family: provider field stays empty (no pinning), like DeepSeek.
    'google/gemini-4-argon': [],
    'google/gemini-4-hydrogen': [],
    'google/gemini-4-neon': [],
    'google/gemini-4-carbon': [],
    'google/gemini-4-helium': [],

    // Opus
    'anthropic/claude-opus-4.6': [
        'Anthropic',
        'Google'
    ],

    // Deepseek family
    'deepseek/deepseek-v3.2': [],
    'deepseek/deepseek-v4.1-flash': [],
    'deepseek/deepseek-v4-pro-0813': [],

    'deepseek/deepseek-v3.1-terminus': [
        'SiliconFlow',
        'Novita'
    ],

    'deepseek/deepseek-r1-0528': [
        'SiliconFlow',
        'Novita'
    ],

    // Gemma
    'google/gemma-4-31b-it': [
        'Parasail',
        'SiliconFlow',
        'Novita'
    ],

    // Mimo
    'xiaomi/mimo-v2.6-pro': [
        'Xiaomi',
        'DeepInfra'
    ]
};

eventSource.on(
    event_types.CHATCOMPLETION_MODEL_CHANGED,
    (model) => {

        const providers = document.querySelector(
            '#openrouter_providers_chat'
        );

        if (!providers) return;

        if (!providerMap[model]) return;

        Array.from(providers.options).forEach(option => {
            option.selected = providerMap[model].includes(
                option.value
            );
        });

        providers.dispatchEvent(
            new Event('change', { bubbles: true })
        );

        oai_settings.openrouter_providers = [...providerMap[model]];
    }
);

// Allow fallback providers - only these models, nothing else.
const freeRoutingModels = new Set([
    'deepseek/deepseek-v3.2',
    'deepseek/deepseek-v4.1-flash',
    'deepseek/deepseek-v4-pro-0813',
    'google/gemini-4-argon',
    'google/gemini-4-hydrogen',
    'google/gemini-4-neon',
    'google/gemini-4-carbon',
    'google/gemini-4-helium',
]);

eventSource.on(
    event_types.CHATCOMPLETION_MODEL_CHANGED,
    (model) => {
        const wanted = freeRoutingModels.has(model);
        const box = document.querySelector('#openrouter_allow_fallbacks');
        if (box) {
            box.checked = wanted;
            box.dispatchEvent(new Event('input', { bubbles: true }));
        }
        oai_settings.openrouter_allow_fallbacks = wanted;
    }
);

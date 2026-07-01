import {streamText} from 'ai'
import { openrouter } from '../lib/ai'

export default {
    async generateRecipe(prompt: string) {
        const result =  streamText({
            model: openrouter('liquid/lfm-2.5-1.2b-thinking:free'),
            prompt:prompt
        })
        return result.textStream
    }
}
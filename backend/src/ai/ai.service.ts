
import {
    Injectable,
    InternalServerErrorException,
    BadGatewayException,
} from '@nestjs/common'

@Injectable()
export class AiService {
    async suggestCollection(name: string) {
        const apiKey = process.env.AI_API_KEY
        const apiUrl = process.env.AI_API_URL
        const model = process.env.AI_MODEL

        if (!apiKey || !apiUrl || !model) {
            throw new InternalServerErrorException(
                'AI configuration is incomplete',
            )
        }

        const prompt = `
      You are a historical firearms encyclopedia assistant.

      Provide historical information about this firearm:
      "${name}"

      Return ONLY valid JSON with these fields:
      {
        "origin": "Country of origin",
        "category": "Rifle, Handgun, Shotgun, or Other",
        "description": "A concise historical description"
      }

      Rules:
      - Use factual and neutral historical information.
      - If the firearm cannot be identified, state that clearly.
      - Do not provide instructions for using or modifying weapons.
      - Do not invent historical facts.
    `

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model,
                    messages: [
                        {
                            role: 'user',
                            content: prompt,
                        },
                    ],
                    response_format: {
                        type: 'json_object',
                    },
                }),
            })

            if (!response.ok) {
                throw new BadGatewayException(
                    'Failed to get response from AI service',
                )
            }

            const result = await response.json()
            const content = result.choices?.[0]?.message?.content

            if (!content) {
                throw new BadGatewayException(
                    'AI returned an empty response',
                )
            }

            return JSON.parse(content)
        } catch (error) {
            if (error instanceof BadGatewayException) {
                throw error
            }

            throw new BadGatewayException(
                'Unable to process AI suggestion',
            )
        }
    }
}

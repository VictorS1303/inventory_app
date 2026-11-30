import type { APIRoute } from 'astro'
import { getStore } from '@netlify/blobs'

const imageStore = getStore('inventory-images')

const IMAGE_EXTENSIONS: Record<string, string> =
{
    jpg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp'
}

export const GET: APIRoute = async ({ params }) =>
{
    const imagePath = params.path ?? ''
    const [directory, fileName] = imagePath.split('/')

    if(
        !['users', 'products'].includes(directory) ||
        !fileName ||
        !/^[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(fileName)
    )
    {
        return new Response('Not found', { status: 404 })
    }

    const extension = fileName.split('.').pop() ?? ''
    const contentType = IMAGE_EXTENSIONS[extension]

    const image = await imageStore.get(
        `${directory}/${fileName}`,
        {
            type: 'arrayBuffer',
            consistency: 'strong'
        }
    )

    if(!image)
    {
        return new Response('Image not found', { status: 404 })
    }

    return new Response(image, {
        headers:
        {
            'Content-Type': contentType,
            'Cache-Control': 'public, max-age=31536000, immutable'
        }
    })
}
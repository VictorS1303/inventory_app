

// import { supabaseAdmin } from '@/lib/supabase_admin'
// import { convertImageToWebp } from '@/utils/converters/converters'
// import type { APIRoute } from 'astro'

// export const prerender = false

// const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5 MB
// const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

// const json = (body: object, status: number) =>
//     new Response(JSON.stringify(body), {
//         status,
//         headers: { 'Content-Type': 'application/json' }
//     })

// export const POST: APIRoute = async ({ request, locals }) =>
// {

//     // RESTRICT SOFT DELETED USERS (only applies when a session exists)
//     if(user)
//     {
//         const { data: signedInUser, error: userError } = await supabaseAdmin
//             .from('users')
//             .select('is_soft_deleted')
//             .eq('id', user.id)
//             .maybeSingle()

//         if(userError || !signedInUser || signedInUser.is_soft_deleted)
//         {
//             return json({ error: 'Access denied' }, 403)
//         }
//     }

//     const formData = await request.formData()
//     const file = formData.get('profile_image_input')

//     if(!file || typeof file === 'string')
//     {
//         return json({ error: 'Brak zdjęcia' }, 400)
//     }

//     if(!ALLOWED_TYPES.includes(file.type) || file.size > MAX_FILE_SIZE)
//     {
//         return json({ error: 'Nieprawidłowy plik obrazu' }, 400)
//     }

//     try
//     {
//         const buffer = Buffer.from(await file.arrayBuffer())
//         const webpBuffer = await convertImageToWebp(buffer)

//         return new Response(webpBuffer, {
//             status: 200,
//             headers: { 'Content-Type': 'image/webp' }
//         })
//     }
//     catch
//     {
//         return json({ error: 'Nieprawidłowy plik obrazu' }, 400)
//     }
// }
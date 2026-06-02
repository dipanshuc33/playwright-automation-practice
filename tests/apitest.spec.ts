import { test, expect } from '@playwright/test'

test('api test1', async ({ request }) => {
   const tagsraw = await request.get('https://conduit-api.bondaracademy.com/api/tags')
   console.log(tagsraw) //rawa text
    const tagsrawjson = await tagsraw.json()
   console.log(tagsrawjson) //jsonformat
  
   expect(tagsraw.status()).toBe(200)  // we can as amny assertions we want 
   // before doing API automation we should check the this in Postman orv any APi tool.
  
})

test.only('api test2', async ({ request }) => {

   const tagsraw = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0')
  // we can as amny assertions we want 
   // before doing API automation we should check the this in Postman orv any APi tool.

   console.log(tagsraw) 

   const jsonresponse = await tagsraw.json()

   console.log(jsonresponse) 

   expect(tagsraw.status()).toBe(200)
})
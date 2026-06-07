import { test, expect } from '@playwright/test'

test('@smoke group1', async () => {
    console.log('this is test1')
})

test('@smoke @regression group1', async () => {
   console.log('this is test2')  
})

// tag can be written as 
test( 'group11',{tag: '@piyush'}, async () => {
  console.log('this is test3') 
})
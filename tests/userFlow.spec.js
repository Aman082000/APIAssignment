import { test, expect } from '@playwright/test';
import {UserApi} from '../api/userApi.js';
 
  test('Create, Get and Update User', async ({ request }) => {

    //Register
    const registerResponse = await UserApi.registerUser(request);
    expect(registerResponse.status()).toBe(200);

    const registerBody = await registerResponse.json();
    console.log(registerBody);
    const id = registerBody.id;


    //Get
    const getResponse = await UserApi.getUser(request, id);
    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();
    console.log(getBody);

    expect(getBody.data.id).toBe(id);
    expect(getBody.data.first_name).toBe("Eve");
    expect(getBody.data.last_name).toBe("Holt");


    //Update
    const updateResponse = await UserApi.updateUser(request, id);
    expect(updateResponse.status()).toBe(200);
    
    const updateBody = await updateResponse.json();
    console.log(updateBody);

    expect(updateBody.name).toBe('morpheus');
    expect(updateBody.job).toBe('zion resident');
    expect(updateBody.updatedAt).toBeTruthy();

  });


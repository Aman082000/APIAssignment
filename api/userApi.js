import {HEADERS, BASE_URL} from '../constants/apiConstants';
/*
    Create a user, validate the response http status code. Fetch and store userId.
    Get the created user details and validate the same.
    Update user's name, and validate the same.
*/

export class UserApi{

    static async registerUser(request){
        //Create a user, validate the response http status code. Fetch and store userId.
        return await request.post(`${BASE_URL}/api/register`,{
            headers: HEADERS,
            data: {
                "email": "eve.holt@reqres.in", 
                "password": "pistol"
            }
        })
    }

    static async getUser(request, id){
        return await request.get(`${BASE_URL}/api/users/${id}`, {
            headers: HEADERS
        })
    }

    static async updateUser(request, id){
        return await request.put(`${BASE_URL}/api/users/${id}`, {
            headers: HEADERS,
            data: {
                "name": "morpheus", 
                "job": "zion resident"
            }
        })
    }

}
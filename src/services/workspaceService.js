import ENVIRONMENT from "../config/environment"

const URL_BACKEND = ENVIRONMENT.URL_BACKEND

export async function getWorkspaces (access_token){
    const response = await fetch(
        URL_BACKEND + '/api/workspaces',
        {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + access_token
            }
        }
    )
    const data = await response.json()
    return data
}

export async function createWorkspace (access_token, title, description){
    const response = await fetch(
        URL_BACKEND + '/api/workspaces',
        {
            method: 'POST',
            body: JSON.stringify({
                title: title,
                description: description
            }),
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + access_token
            }
        }
    )
    const data = await response.json()
    return data
}
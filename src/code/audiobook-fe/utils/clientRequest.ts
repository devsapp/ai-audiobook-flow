export async function request(url: string, data?: any): Promise<any> {
    if (!data) {
        data = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    }
    const res = await fetch(url, data);
    const result: any = await res.json();
    return result;
}

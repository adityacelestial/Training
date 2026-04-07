const BASE_URL="https://jsonplaceholder.typicode.com/posts";


async function fetchwithTimeout(url, options = {}, timeout = 5000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    try {
        const response = await fetch(url, {          
            ...options,
            signal: controller.signal
        });
        console.log(`[${options.method || "GET"}] ${url} ${response.status}`);

        if (!response.ok) {
            return {
                success: false,
                data: null,
                error: `HTTP ${response.status}: ${response.statusText}`
            };
        }

        const data = await response.json();
        return { success: true, data };
    } catch (error) {
        if (error.name === "AbortError") {          
            return { success: false, data: null, error: "Request timed out" };
        }
        return { success: false, data: null, error: error.message };
    } finally {
        clearTimeout(id);
    }
}

async function getAllPosts(limit)
{
    const url=limit? `${BASE_URL}?_limit=${limit}`:BASE_URL
    return await fetchwithTimeout(url)
}
async function getPost(id)
{
    if(!id)
    {
        return {success:false,data:null,error:"post id required"}
    }
    const url=`${BASE_URL}/${id}`;
    return await fetchwithTimeout(url);
}

async function createPost(data)
{
    if(!data)
    {
        return {success:false,data:null,error:"Post data is required"}

    }
    return await fetchwithTimeout(BASE_URL,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    })
}

async function updatePost(id,data)
{
    if(!id||!data)
    {
        return {success:false,data:null,error:"Id and Data were required"}
    }

    const url=`${BASE_URL}/${id}`

    return await fetchwithTimeout(url,{
        method:"PUT",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify(data)
    })
}

async function deletePost(id)
{
    if(!id)
    {
        return {success:false,data:null,error:"Id was required"}
    }
    const url=`${BASE_URL}/${id}`
    const result=await fetchwithTimeout(url,{
        method:"DELETE"
    })

    if(result.success)
    {
        return {success:true,data:{}}
    }
    return result;
}

(async () => {
    console.log(await getAllPosts(5));

    console.log(await getPost(1));

    console.log(await createPost({
        title: "New Post",
        body: "Hello World",
        userId: 1
    }));

    console.log(await updatePost(1, {
        title: "Updated Title"
    }));

    console.log(await deletePost(1));
})();
import { useQuery } from "@tanstack/react-query"
import Loader from "../../Components/Loader";



const TanStack = () => {


    const fetchPosts = async () => {

         // Introduce a 2-second delay
         //await new Promise((resolve) => setTimeout(resolve, 2000));


        // Function to fetch posts
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error('Failed to fetch posts');
        return response.json();
    };


    // useQuery to fetch and manage data
    const { data: posts, isLoading, error } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
        staleTime: 60000, // Data er fresh for 1 minute
        cacheTime: 60000, 
        refetchOnWindowFocus: false, // Disable refetching on window focus
      });

    



    // Loading state
    if (isLoading) return <Loader/>

    // Error state
    if (error) return <p>Error: {error.message}</p>;



    return (


        <div className='py-21 ml-20'>
            <h1>Posts from JSONPlaceholder</h1>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <strong>{post.body}</strong>
                        <p>{post.userId}</p>
                    </li>
                ))}
            </ul>
        </div>


    )
}

export default TanStack
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Loader from "../../Components/Loader";

const Practice1 = () => {
    const queryClient = useQueryClient();

    const { data, isLoading, error } = useQuery({
        queryKey: ["posts"],
        queryFn: () =>
            fetch("https://jsonplaceholder.typicode.com/posts").then((res) =>
                res.json()
            ),
            //staleTime: 4000,
            //cacheTime: 400,
            //gcTime: 6000,
           // refetchInterval: 4000,
    });

    const { mutate, isLoading: isMutating, isError, isSuccess } = useMutation({
        mutationFn: (newPost) =>
            fetch("https://jsonplaceholder.typicode.com/posts", {
                method: "POST",
                body: JSON.stringify(newPost),
                headers: { "Content-Type": "application/json; charset=UTF-8" },
            }).then((res) => res.json()),
        onSuccess: (newPost) => {
            queryClient.setQueryData(["posts"], (oldPosts) => [...(oldPosts || []), newPost]);
        },
    });

    // Loading state
    if (isLoading) return <Loader />;

    // Error state
    if (error || isError) return <p>Error: {error?.message || "An error occurred"}</p>;

    return (
        <div>
            {isMutating && <p>DATA IS BEING ADDED ..............</p>}

            <button
                className="border"
                onClick={() =>
                    mutate({
                        userId: 5000,
                        id: 4000,
                        title: "Hey this is practice useMutation",
                        body: "this is the body of post",
                    })
                }
            >
                Add post
            </button>

            {data?.map((todo) => (
                <div key={todo.id}>
                    <h4>ID: {todo.id}</h4>
                    <h4>Title: {todo.title}</h4>
                    <p>{todo.body}</p>
                </div>
            ))}
        </div>
    );
};

export default Practice1;
async function About() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  // console.log({ response });
  // if (!response.ok) throw new Error("failed to fetch");
  const posts = await response.json();
  // console.log({ posts });

  return (
    <main>
      <div className="font-extrabold">About Us</div>
      {posts.map((post) => {
        
        return <div key={post.title}>{post.title}</div>;
      })}
    </main>
  );
}

export default About;

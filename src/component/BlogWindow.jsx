import './BlogWindow.css'

const BlogWindow = () => {
  const {blogId} = useParams();
  return (
    <div className="blog-window">
      <h1>Blog Window</h1>
      <p>This is where the blog content will be displayed.</p>
    </div>
  )
}
export default BlogWindow
import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

// axios instance with baseURL
import api from "../lib/axios";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validation check
    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    }
    setLoading(true);

    try {
      await api.post("/notes", {
        title,
        content,
      });

      // await axios.post("http://localhost:5001/api/notes", {
      //   title,
      //   content,
      // });
      toast.success("Note created successfully");
      setTitle("");
      setContent("");
      navigate("/");
    } catch (error) {
      console.log("Error creating note:", error);
      toast.error("Error creating note");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 " data-theme="forest">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            <span>Back to Notes</span>
          </Link>
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create New Note</h2>
              <form onSubmit={handleSubmit}>
                <fieldset className="fieldset mb-4">
                  <legend className="fieldset-legend">Title</legend>
                  <input
                    type="text"
                    className="input border rounded-full w-full"
                    placeholder="Note Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </fieldset>
                <fieldset className="fieldset mb-2">
                  <legend className="fieldset-legend">Content</legend>
                  <textarea
                    className="textarea h-32 w-full rounded-3xl"
                    placeholder="Write your note here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  ></textarea>
                </fieldset>

                <div className="card-actions justify-end">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CreatePage;

//       <div className="flex flex-col p-6 rounded-2xl w-md" data-theme="forest">
//         <h2 className="text-2xl text-white mb-2">Create New Note</h2>
{
  /* <fieldset className="fieldset mb-2">
  <legend className="fieldset-legend">Title</legend>
  <input type="text" className="input w-full" placeholder="Note title" />
</fieldset>;
        <fieldset className="fieldset mb-2">
          <legend className="fieldset-legend">Content</legend>
          <textarea
            className="textarea h-24 w-full"
            placeholder="Write your note here..."
          ></textarea>
        </fieldset>
        <div className=" text-end">
          <button className="btn btn-primary">Create Note</button>
        </div>
      </div> */
}

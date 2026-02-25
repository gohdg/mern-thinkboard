import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteDetailPage = () => {
  // const [note, setNote] = useState({});
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const handleDelete = async (e, id) => {
    e.preventDefault();
    console.log(id);
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }
    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully");
      navigate("/");
    } catch (error) {
      console.log("Error in handleDelete:", error);
      toast.error("Error deleting note");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    }
    setSaving(true);

    try {
      await api.put(`notes/${id}`, {
        title,
        content,
      });
      toast.success("Note updated successfully");
      navigate("/");
    } catch (error) {
      console.log("Error updating note:", error);
      toast.error("Error updating note");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    const fetchData = async (id) => {
      try {
        const res = await api.get(`/notes/${id}`);
        const note = res.data;
        // console.log(note._id);
        if (!note) {
          toast.error("Note not found");
          navigate("/");
          return;
        }
        setTitle(note.title);
        setContent(note.content);
      } catch (error) {
        console.log("Error fetching note:", error);
      } finally {
        setLoading(false);
      }
    };
    if (!id) {
      navigate("/");
      return;
    }
    fetchData(id);
  }, [id, navigate]);

  if (loading) {
    return (
      <div className=" min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className=" animate-spin size-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 " data-theme="forest">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="card-actions justify-between">
            <Link to={"/"} className="btn btn-ghost mb-6 ">
              <ArrowLeftIcon className="size-5" />
              <span>Back to Notes</span>
            </Link>
            <button
              className="btn btn-outline"
              onClick={(e) => handleDelete(e, id)}
            >
              <Trash2Icon className="size-5" />
              Delete Note
            </button>
          </div>
          <div className="card bg-base-100">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <fieldset className="fieldset mb-4">
                  <legend className="fieldset-legend">Title</legend>
                  <input
                    type="text"
                    className="input border rounded-full w-full"
                    placeholder="Note Title"
                    value={title ? title : ""}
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
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Changes"}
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
export default NoteDetailPage;

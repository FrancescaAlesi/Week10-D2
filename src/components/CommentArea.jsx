import { useEffect, useRef, useState } from "react";
import { COMMENTS_URL, TOKEN, authHeaders } from "../config";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";

const CommentArea = ({ asin }) => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errore, setErrore] = useState(null);
  const controllerRef = useRef(null);

  const fetchComments = async () => {
    if (!TOKEN) {
      setErrore("manca VITE_API_TOKEN nel file .env (poi riavvia npm run dev)");
      return;
    }
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setIsLoading(true);
    setErrore(null);
    try {
      const response = await fetch(COMMENTS_URL + asin, {
        headers: authHeaders(),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      setComments(data);
    } catch (err) {
      if (err.name !== "AbortError") setErrore(err.message);
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  };

  // sostituisce componentDidMount + componentDidUpdate + componentWillUnmount
  useEffect(() => {
    if (asin) fetchComments();
    return () => controllerRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asin]);

  const deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setComments((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      setErrore(`eliminazione non riuscita (${err.message})`);
    }
  };

  return (
    <div>
      {errore && <ErrorAlert message={errore} />}
      <AddComment asin={asin} onCommentAdded={fetchComments} />
      <h6 className="mt-3">Recensioni</h6>
      {isLoading && <Loading />}
      {!isLoading && !errore && comments.length === 0 && (
        <p className="text-body-secondary small">
          Nessuna recensione: scrivi la prima!
        </p>
      )}
      <CommentList comments={comments} onDelete={deleteComment} />
    </div>
  );
};

export default CommentArea;
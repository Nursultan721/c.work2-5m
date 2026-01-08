import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom";

export default function Detail() {
    const [task, setTask] = useState();
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:5000/tasks/${id}`)
        .then(({data}) => setTask(data))
        .catch((e) => {console.log(e);})
    }, [id]);

  return (
  <div className="container">
    <p className="back" onClick={() => navigate(-1)}>
      ← Назад
    </p>

    <div className="detail-header">
      <h1>{task?.title}</h1>

      <span className={`status ${task?.status?.toLowerCase()}`}>
        {task?.status}
      </span>
    </div>

    <p className="detail-text">{task?.text}</p>
  </div>
)

}
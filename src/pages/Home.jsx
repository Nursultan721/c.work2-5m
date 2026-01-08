import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const schema = yup.object({
  title: yup
    .string()
    .required('Название задачи обязательно')
    .min(3, 'Минимум 3 символа'),
  text: yup
    .string()
    .required('Описание обязательно')
    .min(5, 'Минимум 5 символов'),
}).required()

export default function Home() {
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('Normal') 
  const [editingTask, setEditingTask] = useState(null) 

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      text: '',
    },
  })

  const fetchTasks = () => {
    axios
      .get('http://localhost:5000/tasks')
      .then(({ data }) => setTasks(data))
      .catch((e) => {
        console.log(e)
        toast.error('Не удалось загрузить задачи')
      })
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const onSubmit = async (formData) => {
    const payload = {
      ...formData,
      status, 
    }

    try {
      if (editingTask) {
        await axios.put(`http://localhost:5000/tasks/${editingTask.id}`, payload)
        toast.success('Задача обновлена')
      } else {
        await axios.post('http://localhost:5000/tasks', payload)
        toast.success('Задача создана')
      }

      fetchTasks()
      reset()
      setStatus('Normal')
      setEditingTask(null)
    } catch (error) {
      console.log(error)
      toast.error('Ошибка при сохранении задачи')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить эту задачу?')) return

    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`)
      toast.success('Задача удалена')
      fetchTasks()
    } catch (error) {
      console.log(error)
      toast.error('Ошибка при удалении задачи')
    }
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    reset({
      title: task.title,
      text: task.text,
    })
    setStatus(task.status || 'Normal')
  }

  const handleCancelEdit = () => {
    setEditingTask(null)
    reset({
      title: '',
      text: '',
    })
    setStatus('Normal')
  }

  const priorityButtonStyle = (value) => ({
    backgroundColor: status === value ? '#0475FF' : 'transparent',
    color: status === value ? '#fff' : '#000',
    borderRadius: '20px',
    padding: '4px 16px',
    border: '1px solid #0475FF',
    cursor: 'pointer',
  })

 return (
  <div className="container">
    <ToastContainer />

    <h1 className="title">Задачи</h1>
    <h2 className="subtitle">Список задач</h2>

    <section className="task-grid">
      {tasks.map((task, indx) => (
        <div key={task.id} className="task-card">
          <p className="task-status-wrapper">
            <span className={`task-status ${task.status?.toLowerCase() || 'normal'}`}>
              {task.status || 'Normal'}
            </span>
          </p>

          <h2 className="task-title">
            №{indx + 1} {task.title}
          </h2>

          <p className="task-text">
            {task.text.length > 40 ? `${task.text.slice(0, 40)}...` : task.text}
          </p>

          <div className="task-buttons">
            <Link to={`/detail/${task.id}`}>
              <button className="btn">Открыть</button>
            </Link>

            <button className="btn" onClick={() => handleEdit(task)}>
              Изменить
            </button>

            <button className="btn" onClick={() => handleDelete(task.id)}>
              Удалить
            </button>
          </div>
        </div>
      ))}
    </section>

    <form onSubmit={handleSubmit(onSubmit)} className="task-form">
      <h3>{editingTask ? 'Редактировать задачу' : 'Создать задачу'}</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Название задачи</label>
          <input type="text" {...register('title')} />
          {errors.title && <span className="error">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <label>Описание</label>
          <input type="text" {...register('text')} />
          {errors.text && <span className="error">{errors.text.message}</span>}
        </div>

        <div className="priority">
          <p>Приоритет</p>
          <div className="priority-buttons">
            <button type="button" className={priorityButtonStyle('Normal')} style={{
              backgroundColor: 'green',
              width: '60px',
              borderRadius: '20px',
            }} onClick={() => setStatus('Normal')}>
              Normal
            </button>
            <button type="button" className={priorityButtonStyle('Middle')} style={{
              backgroundColor: 'yellow',
              width: '60px',
              borderRadius: '20px',
            }} onClick={() => setStatus('Middle')}>
              Middle
            </button>
            <button type="button" className={priorityButtonStyle('High')} style={{
              backgroundColor: 'red',
              width: '60px',
              borderRadius: '20px',
            }} onClick={() => setStatus('High')}>
              High
            </button>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isSubmitting} className="submit-btn">
          {editingTask ? 'Сохранить изменения' : 'Создать задачу'}
        </button>

        {editingTask && (
          <button type="button" onClick={handleCancelEdit} className="cancel-btn">
            Отмена
          </button>
        )}
      </div>
    </form>
  </div>
)

}
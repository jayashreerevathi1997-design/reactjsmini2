import { useState } from 'react';
import { HashRouter, Routes, Route, Link, NavLink, useParams } from 'react-router-dom';
import './2miniproject.css';

// 1. Login Form Component
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    }
    if (!password.trim()) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert('Login successful!');
    }
  };

  return (
    <div className="form-container">
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

// 2. Dynamic Todo List Component
function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask }]);
      setNewTask('');
    }
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="form-container">
      <h2>Dynamic Todo List</h2>
      <form onSubmit={addTask}>
        <div className="form-group">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter a new task"
          />
          <button type="submit">Add Task</button>
        </div>
      </form>
      <ul className="todo-list">
        {tasks.map(task => (
          <li key={task.id}>
            <span>{task.text}</span>
            <button onClick={() => removeTask(task.id)} className="delete-btn">
              Remove
            </button>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && <p className="empty-message">No tasks yet. Add one above!</p>}
    </div>
  );
}

// 3. Contact Form Component
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="form-container">
      <h2>Contact Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label>Message:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter your message"
            rows="4"
          />
          {errors.message && <span className="error">{errors.message}</span>}
        </div>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

// 4. Subscription Form Component
function SubscriptionForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    agreeToTerms: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing, ${formData.name}!`);
    setFormData({ name: '', email: '', agreeToTerms: false });
  };

  return (
    <div className="form-container">
      <h2>Subscription Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>
        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleChange}
            id="terms"
          />
          <label htmlFor="terms">I agree to the terms and conditions</label>
        </div>
        <button type="submit" disabled={!formData.agreeToTerms}>
          Subscribe
        </button>
      </form>
    </div>
  );
}

// 5. Student List Component
function StudentList() {
  const [students] = useState([
    { id: 1, name: 'Alice Johnson', marks: 85 },
    { id: 2, name: 'Bob Smith', marks: 42 },
    { id: 3, name: 'Charlie Brown', marks: 78 },
    { id: 4, name: 'Diana Ross', marks: 35 },
    { id: 5, name: 'Edward King', marks: 92 },
    { id: 6, name: 'Fiona Apple', marks: 50 },
    { id: 7, name: 'George Wilson', marks: 67 }
  ]);

  return (
    <div className="form-container">
      <h2>Student List</h2>
      <ul className="student-list">
        {students.map(student => (
          <li
            key={student.id}
            className={student.marks > 50 ? 'highlight' : 'low-score'}
          >
            <span className="student-name">{student.name}</span>
            <span className="student-marks">{student.marks} marks</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 6. Task Manager Component
function TaskManager() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete React project', completed: false },
    { id: 2, text: 'Review documentation', completed: false },
    { id: 3, text: 'Write unit tests', completed: false },
    { id: 4, text: 'Deploy to production', completed: false }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="form-container">
      <h2>Task Manager</h2>
      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              id={`task-${task.id}`}
            />
            <label htmlFor={`task-${task.id}`}>{task.text}</label>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 7. Greeting Message Component
function GreetingMessage() {
  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      return { message: 'Good Morning!', icon: '🌅', period: 'morning' };
    }
    if (hour >= 12 && hour < 17) {
      return { message: 'Good Afternoon!', icon: '☀️', period: 'afternoon' };
    }
    if (hour >= 17 && hour < 21) {
      return { message: 'Good Evening!', icon: '🌆', period: 'evening' };
    }
    return { message: 'Good Night!', icon: '🌙', period: 'night' };
  };

  const greeting = getGreeting();

  return (
    <div className="form-container">
      <h2>Greeting Message</h2>
      <div className={`greeting-box ${greeting.period}`}>
        <span className="greeting-icon">{greeting.icon}</span>
        <p className="greeting-text">{greeting.message}</p>
        <p className="greeting-time">Current time: {new Date().toLocaleTimeString()}</p>
      </div>
    </div>
  );
}

// 8. Number Filter Component
function NumberFilter() {
  const [numbers] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);

  const evenNumbers = numbers.filter(num => num % 2 === 0);

  return (
    <div className="form-container">
      <h2>Number Filter</h2>
      <p className="filter-info">Showing only even numbers:</p>
      <div className="number-grid">
        {evenNumbers.map(num => (
          <span key={num} className="even-number">{num}</span>
        ))}
      </div>
    </div>
  );
}

// 9. Simple Portfolio Website Component
function PortfolioWebsite() {
  const PortfolioHome = () => (
    <div className="portfolio-page">
      <h3>Welcome to My Portfolio</h3>
      <p>I am a passionate web developer specializing in React and modern web technologies.</p>
      <div className="portfolio-highlights">
        <div className="highlight-item">
          <span className="highlight-number">50+</span>
          <span className="highlight-label">Projects</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-number">5+</span>
          <span className="highlight-label">Years Experience</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-number">30+</span>
          <span className="highlight-label">Happy Clients</span>
        </div>
      </div>
    </div>
  );

  const PortfolioAbout = () => (
    <div className="portfolio-page">
      <h3>About Me</h3>
      <p>Hello! I'm a full-stack developer with expertise in:</p>
      <ul className="skills-list">
        <li>React & React Native</li>
        <li>Node.js & Express</li>
        <li>MongoDB & PostgreSQL</li>
        <li>TypeScript & JavaScript</li>
      </ul>
    </div>
  );

  const PortfolioContact = () => (
    <div className="portfolio-page">
      <h3>Contact Me</h3>
      <div className="contact-info">
        <p>Email: developer@example.com</p>
        <p>Phone: +1 234 567 8900</p>
        <p>Location: New York, USA</p>
      </div>
    </div>
  );

  return (
    <div className="form-container router-container">
      <h2>9. Portfolio Website</h2>
      <HashRouter>
        <nav className="router-nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
        </nav>
        <div className="router-content">
          <Routes>
            <Route path="/" element={<PortfolioHome />} />
            <Route path="/about" element={<PortfolioAbout />} />
            <Route path="/contact" element={<PortfolioContact />} />
          </Routes>
        </div>
      </HashRouter>
    </div>
  );
}

// 10. Navigation App Component
function NavigationApp() {
  const NavHome = () => (
    <div className="nav-page">
      <h3>Home</h3>
      <p>Welcome to our company! We provide innovative solutions for your business needs.</p>
    </div>
  );

  const NavServices = () => (
    <div className="nav-page">
      <h3>Our Services</h3>
      <ul className="services-list">
        <li>Web Development</li>
        <li>Mobile App Development</li>
        <li>UI/UX Design</li>
        <li>Cloud Solutions</li>
      </ul>
    </div>
  );

  const NavContact = () => (
    <div className="nav-page">
      <h3>Contact Us</h3>
      <p>Get in touch with us for any inquiries.</p>
      <p>Email: info@company.com</p>
    </div>
  );

  return (
    <div className="form-container router-container">
      <h2>10. Navigation App</h2>
      <HashRouter>
        <nav className="router-nav style-2">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link-2 active' : 'nav-link-2'}>Home</NavLink>
          <NavLink to="/services" className={({ isActive }) => isActive ? 'nav-link-2 active' : 'nav-link-2'}>Services</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link-2 active' : 'nav-link-2'}>Contact</NavLink>
        </nav>
        <div className="router-content">
          <Routes>
            <Route path="/" element={<NavHome />} />
            <Route path="/services" element={<NavServices />} />
            <Route path="/contact" element={<NavContact />} />
          </Routes>
        </div>
      </HashRouter>
    </div>
  );
}

// 11. Blog App Component
function BlogApp() {
  const posts = [
    { id: 1, title: 'Getting Started with React', content: 'React is a powerful JavaScript library for building user interfaces. It uses a component-based architecture that makes code reusable and maintainable. In this post, we explore the basics of React including JSX, components, props, and state management.' },
    { id: 2, title: 'Understanding React Hooks', content: 'Hooks are a new addition in React 16.8 that let you use state and other React features without writing a class. The most commonly used hooks are useState and useEffect. This guide covers all the essential hooks you need to know.' },
    { id: 3, title: 'React Router Tutorial', content: 'React Router is the standard routing library for React. It enables navigation among views in a React application, allows browser URL changes, and keeps the UI in sync with the URL. Learn how to implement routing in your React apps.' }
  ];

  const BlogList = () => (
    <div className="blog-list">
      <h3>Blog Posts</h3>
      {posts.map(post => (
        <div key={post.id} className="blog-item">
          <Link to={`/post/${post.id}`} className="blog-link">{post.title}</Link>
        </div>
      ))}
    </div>
  );

  const BlogPost = () => {
    const { id } = useParams();
    const post = posts.find(p => p.id === parseInt(id));

    if (!post) return <p>Post not found</p>;

    return (
      <div className="blog-post">
        <Link to="/" className="back-link">← Back to Posts</Link>
        <h3>{post.title}</h3>
        <p>{post.content}</p>
      </div>
    );
  };

  return (
    <div className="form-container router-container">
      <h2>11. Blog App</h2>
      <HashRouter>
        <div className="router-content">
          <Routes>
            <Route path="/" element={<BlogList />} />
            <Route path="/post/:id" element={<BlogPost />} />
          </Routes>
        </div>
      </HashRouter>
    </div>
  );
}

// 12. Movie Details App Component
function MovieApp() {
  const movies = [
    { id: 1, title: 'The Matrix', year: 1999, genre: 'Sci-Fi', rating: 8.7, description: 'A computer programmer discovers that reality as he knows it is a simulation created by machines, and joins a rebellion to break free.' },
    { id: 2, title: 'Inception', year: 2010, genre: 'Sci-Fi/Thriller', rating: 8.8, description: 'A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into the mind of a CEO.' },
    { id: 3, title: 'Interstellar', year: 2014, genre: 'Sci-Fi/Adventure', rating: 8.6, description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.' },
    { id: 4, title: 'The Dark Knight', year: 2008, genre: 'Action/Drama', rating: 9.0, description: 'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological tests of his ability to fight injustice.' }
  ];

  const MovieList = () => (
    <div className="movie-list">
      <h3>Popular Movies</h3>
      <div className="movie-grid">
        {movies.map(movie => (
          <Link key={movie.id} to={`/movie/${movie.id}`} className="movie-card">
            <div className="movie-poster">{movie.title.charAt(0)}</div>
            <div className="movie-info">
              <h4>{movie.title}</h4>
              <p>{movie.year} • {movie.genre}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );

  const MovieDetails = () => {
    const { id } = useParams();
    const movie = movies.find(m => m.id === parseInt(id));

    if (!movie) return <p>Movie not found</p>;

    return (
      <div className="movie-details">
        <Link to="/" className="back-link">← Back to Movies</Link>
        <div className="movie-detail-card">
          <div className="movie-poster-large">{movie.title.charAt(0)}</div>
          <div className="movie-detail-info">
            <h3>{movie.title}</h3>
            <p><strong>Year:</strong> {movie.year}</p>
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p><strong>Rating:</strong> ⭐ {movie.rating}/10</p>
            <p className="movie-description">{movie.description}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="form-container router-container">
      <h2>12. Movie Details App</h2>
      <HashRouter>
        <div className="router-content">
          <Routes>
            <Route path="/" element={<MovieList />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
          </Routes>
        </div>
      </HashRouter>
    </div>
  );
}

// Main Component - Displays all forms
function MiniProjects() {
  return (
    <div className="mini-projects">
      <h1>React Mini Projects</h1>
      <div className="projects-grid">
        <LoginForm />
        <TodoList />
        <ContactForm />
        <SubscriptionForm />
        <StudentList />
        <TaskManager />
        <GreetingMessage />
        <NumberFilter />
        <PortfolioWebsite />
        <NavigationApp />
        <BlogApp />
        <MovieApp />
      </div>
    </div>
  );
}

export default MiniProjects;

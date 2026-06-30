import "./App.css";

import Header from "./components/header";
import StudentInfo from "./components/student_info";
import Biography from "./components/biography";

function App() {
  return (
    <div className="container">

      <Header />

      <StudentInfo
        name="Eddison C. Abragan"
        course="Bachelor of Science in Information Technology"
        year="4th Year"
        school="St. Michael's College"
      />

      <Biography
        bio="I am an Information Technology student and also a 4th year student that who loves to explore more about technology. I love learning new things such as in creating imaginary projects to real life."
      />

    </div>
  );
}

export default App;
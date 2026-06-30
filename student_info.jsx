function StudentInfo(props) {
  return (
    <div className="card">
      <h2>Student Profile</h2>

      <div><strong>Name:</strong> {props.name}</div>
      <div><strong>Course:</strong> {props.course}</div>
      <div><strong>Year Level:</strong> {props.year}</div>
      <div><strong>School:</strong> {props.school}</div>

    </div>
  );
}

export default StudentInfo;
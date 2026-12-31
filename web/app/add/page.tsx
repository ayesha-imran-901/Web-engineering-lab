import AddGroupForm from "./AddGroupForm";


export default function AddGroupPage() {
  return (
    <main className="groups-container">
      <div className="group-card">
        <h1>Add Study Group</h1>
        <AddGroupForm />
      </div>
    </main>
  );
}
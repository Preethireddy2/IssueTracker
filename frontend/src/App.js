import logo from './logo.svg';
import './App.css';
import IssueAdd from './component/IssueAdd';
import IssueList from './component/IssueList';
import IssueTable from './component/IssueTable';

function App() {
  return (
    <div className="App">
      <IssueAdd/>
      <IssueList/>
      <IssueTable/>
    </div>
  );
}

export default App;

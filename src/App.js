import './App.css';
import Card from "./day2/Card";
const App = ()=>{
  return (
    // 화면에 보여지는 영역 : JSX문법
    <div className="card-wrap">
    <Card file='card01' title='DAY1'/>
    <Card file='card02' title='DAY2'/>
    <Card file='card03' title='KREWDAY'/>
    </div>
  );
}
export default App;
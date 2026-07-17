import { useState } from 'react'
import { data } from './data'
import './App.css'
import Activities from './Activities';

function App() {

  const [activities, setActivities] = useState(data);

  const completeActivity = (id) => {
    let newActivity = activities.filter((activity) => activity.id !== id);
    setActivities(newActivity)
  }

  return (
    <div>

    <div className="container">
    <h1>MY {activities.length} BUCKET ACTIVITIES TO TRY</h1>
    </div>

    {activities.map((activity => {
    const { id } = activity;

    return (<Activities
    key={id}
    activity={activity}
    completeActivity={completeActivity}/>)

}))}

     <div className="container">
  <button className="btn delete" onClick = {() => setActivities([]) }>Delete All! </button>
  </div>

      </div>
  )
}


export default App;

import { useState } from 'react'

function Activities({ activity, completeActivity }) {

const { id, action , image} = activity;

return (
<div>

<div className="container">
<h2> {id} - {action}</h2>
</div>

<div className="container">
<img src={image} width="400px"  alt="photo" />
</div>


<div className="container">
<button className="btn completed" onClick={() => completeActivity(id)}>🎉Completed!</button>
</div>

</div>
)
}

export default Activities;

import { Bookmark } from 'lucide-react'

const Card = (props) => {
  return (
    <div className="card">
        <div>
          <div className="top">
            <img src={props.logo} alt="" />
            <button>Save <Bookmark size={12} /></button>
          </div>

          <div className="center">
            <h3>{props.company} <span>{props.postedDate}</span></h3>
            <h2>{props.role}</h2>

            <div className="tag">
              <h4>{props.jobType}</h4>
              <h4>{props.experienceLevel}</h4>
            </div>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>{props.pay}</h3>
            <p>{props.location.city}, {props.location.country}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}

export default Card
import Card from './components/Card'

const App = () => {
  const jobs = [
    {
      companyName: "Google",
      postedDate: "2 days ago",
      role: "Frontend Developer",
      pay: "$120/hr",
      jobType: "Full Time",
      experienceLevel: "Senior Level",
      location: {
        city: "Mumbai",
        country: "India"
      },
      companyLogo: "https://imgs.search.brave.com/7oRMZ5ifuTywDSOtzsemEMjW7jsmHMLZeDMZPLycObU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dmVjdG9ybG9nby56/b25lL2xvZ29zL2dv/b2dsZS9nb29nbGUt/dGlsZS5zdmc"
    },
    {
      companyName: "Microsoft",
      postedDate: "5 days ago",
      role: "React Developer",
      pay: "$100/hr",
      jobType: "Part Time",
      experienceLevel: "Junior Level",
      location: {
        city: "Bangalore",
        country: "India"
      },
      companyLogo: "https://imgs.search.brave.com/oLiz6Loq5UA8taX7PnpqBFyD2zwEUbMAqO16xnameas/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzI1LzEvbWljcm9z/b2Z0LWxvZ28tcG5n/X3NlZWtsb2dvLTI1/ODQ1NC5wbmc"
    },
    {
      companyName: "Amazon",
      postedDate: "1 day ago",
      role: "Full Stack Developer",
      pay: "$110/hr",
      jobType: "Full Time",
      experienceLevel: "Mid Level",
      location: {
        city: "Seattle",
        country: "USA"
      },
      companyLogo: "https://imgs.search.brave.com/vdisguEi93kT8gR8t2QMpF0G58_wC4PTL6r8N-Zwfp4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dGhlYnVzaW5lc3N0/b29sa2l0LmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNS8w/OC9hbWF6b24tbG9n/by0xLnBuZw"
    },
    {
      companyName: "Netflix",
      postedDate: "3 days ago",
      role: "UI/UX Designer",
      pay: "$90/hr",
      jobType: "Part Time",
      experienceLevel: "Senior Level",
      location: {
        city: "New York",
        country: "USA"
      },
      companyLogo: "https://imgs.search.brave.com/_1M5_bNqziiQwWOv7Lgueyd7ZbiOVadH1oxdEmJlbvg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMudHVyYm9sb2dv/LmNvbS9ibG9nL2Vu/LzIwMTkvMDgvMTkw/ODUwMzEvbmV0Zmxp/eC1zaG9ydC12ZXJz/aW9uLWxvZ28ucG5n"
    },
    {
      companyName: "Adobe",
      postedDate: "4 days ago",
      role: "Python Developer",
      pay: "$95/hr",
      jobType: "Full Time",
      experienceLevel: "Junior Level",
      location: {
        city: "London",
        country: "UK"
      },
      companyLogo: "https://imgs.search.brave.com/MjdO0umT3qt0Hfw-gMnpMJHNU9g64f_yzQrEBAGdCLA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L01Q/UWhmRzlrYTlKNUp1/MnJ5ZER3RVkuanBn"
    },
    {
      companyName: "Spotify",
      postedDate: "6 days ago",
      role: "Backend Developer",
      pay: "$105/hr",
      jobType: "Full Time",
      experienceLevel: "Mid Level",
      location: {
        city: "Stockholm",
        country: "Sweden"
      },
      companyLogo: "https://imgs.search.brave.com/ynQfmld2GyeAxnv6-m3ITteKY4pjsZXIKgguJrNSt7Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9icmFu/ZGluZ2ZvcnVtLm9y/Zy93cC1jb250ZW50/L3VwbG9hZHMvMjAy/My8xMC9zcG90aWZ5/LWxvZ28tMTAyNHg2/NTEud2VicA"
    },
    {
      companyName: "Meta",
      postedDate: "1 day ago",
      role: "Software Engineer",
      pay: "$130/hr",
      jobType: "Full Time",
      experienceLevel: "Senior Level",
      location: {
        city: "San Francisco",
        country: "USA"
      },
      companyLogo: "https://imgs.search.brave.com/-k7oXv6TOrdo47LESwVywnvV7XEVr2riMt_ilpvlXjw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE3LzE2LzE0LzI2/LzM2MF9GXzE3MTYx/NDI2MTVfZGFYNjZp/U3dhUVhUaWF0MUk1/NDBNUml6ZEcyZUFh/SmguanBn"
    },
    {
      companyName: "Apple",
      postedDate: "7 days ago",
      role: "iOS Developer",
      pay: "$115/hr",
      jobType: "Part Time",
      experienceLevel: "Junior Level",
      location: {
        city: "Cupertino",
        country: "USA"
      },
      companyLogo: "https://imgs.search.brave.com/nSpkwesK2zzy5UfKNJ49tAIthgh2ZdSzuodQSmUgeK0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2tZ/WWRNRDg2TVlROXVa/bXN1dWNpclMuanBn"
    }
  ]

  return (
    <div className='parent'>
      {jobs.map((elem, idx) => {
        return <div key = {idx}>
          <Card postedDate={elem.postedDate} pay ={elem.pay} jobType={elem.jobType} experienceLevel={elem.experienceLevel} location={elem.location} company={elem.companyName} role={elem.role} logo={elem.companyLogo}/>
        </div>
      })}
    </div>
  )
}

export default App
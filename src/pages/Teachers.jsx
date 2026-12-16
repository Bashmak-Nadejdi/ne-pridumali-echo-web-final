import PageHeader from '../components/PageHeader.jsx'
import TeacherCard from '../components/TeacherCard.jsx'
import { teachers } from '../data/teachers.js'
import './Teachers.css'

const leadership = teachers.filter((teacher) => teacher.leadership)
const staff = teachers.filter((teacher) => !teacher.leadership)

function TeacherGrid({ people }) {
  return (
    <div className="grid grid--3">
      {people.map((teacher) => (
        <TeacherCard
          key={teacher.id}
          name={teacher.name}
          role={teacher.role}
          subject={teacher.subject}
          bio={teacher.bio}
          photo={teacher.photo}
        />
      ))}
    </div>
  )
}

export default function Teachers() {
  return (
    <>
      <PageHeader
        title="Преподаватели"
        subtitle="Преподаватели направления — практикующие разработчики и специалисты, которые ведут предметы и проекты студентов."
      />
      <section className="section">
        <div className="container">
          <TeacherGrid people={leadership} />
          <hr className="teachers__divider" />
          <TeacherGrid people={staff} />
        </div>
      </section>
    </>
  )
}

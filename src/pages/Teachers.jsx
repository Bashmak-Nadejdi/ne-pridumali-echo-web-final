import PageHeader from '../components/PageHeader.jsx'
import TeacherCard from '../components/TeacherCard.jsx'
import { teachers } from '../data/teachers.js'

export default function Teachers() {
  return (
    <>
      <PageHeader
        title="Преподаватели"
        subtitle="Преподаватели направления — практикующие разработчики и специалисты, которые ведут предметы и проекты студентов."
      />
      <section className="section">
        <div className="container grid grid--3">
          {teachers.map((teacher) => (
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
      </section>
    </>
  )
}

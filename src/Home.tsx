import type { GroupData, HomeData } from './types'

export function Home({ data }: { data: HomeData }) {
  return <main className="course-home">
    <header className="course-home-heading"><h1>{data.title}</h1><span>{data.groups.length} 个分组</span></header>
    <div className="course-grid">
      {data.groups.map(group => <section className="course-card" key={group.id} aria-labelledby={`group-${group.id}`}>
        <header className="course-card-heading">
          <h2 id={`group-${group.id}`}><a href={group.href}>{group.title}</a></h2>
          <span>{group.courseCount} 门课程</span>
        </header>
        <nav aria-label={`${group.title}课程`}>
          {group.courses.map(course => <a className="course-card-link" key={course.id} href={course.href}>
            <span>{course.title}</span>
            <span className="course-card-count">{[course.noteCount ? `${course.noteCount} 篇笔记` : '', course.resourceCount ? `${course.resourceCount} 个资源` : ''].filter(Boolean).join(' · ')}</span>
          </a>)}
        </nav>
      </section>)}
    </div>
  </main>
}

export function Group({ data }: { data: GroupData }) {
  return <main className="course-home">
    <h1 className="sr-only">课程列表</h1>
    <nav className="breadcrumbs" aria-label="面包屑"><a href="./index.html">所有分组</a><span aria-hidden="true">/</span><span aria-current="page">{data.group.title}</span></nav>
    <header className="course-home-heading"><span>{data.courses.length} 门课程</span></header>
    <nav aria-label="课程列表">
      {data.courses.map(course => <a className="course-row" key={course.id} href={course.href}>
        <div className="course-description"><h2>{course.title}</h2><p>{course.topics.join(' · ')}</p></div>
        <span className="course-count">{[course.noteCount ? `${course.noteCount} 篇笔记` : '', course.resourceCount ? `${course.resourceCount} 个资源` : ''].filter(Boolean).join(' · ')}</span>
      </a>)}
    </nav>
  </main>
}

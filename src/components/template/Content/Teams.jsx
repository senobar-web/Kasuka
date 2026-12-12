import Team from "../../module/team/team";
import Title from "../../module/title/title";
import { TeamsItem } from "../../../../Data";

export default function Teams() {
  return (
    <section
      className="team mt-14"
      id="team"
      aria-label="تیم ما"
      data-aos="fade-up"
    >
      <div className="container mx-auto px-4" data-aos="fade-up">
        <Title title="تیم" text="تیم ما را بررسی کنید" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 ">
          {TeamsItem.map((team) => (
            <Team {...team} key={team.id}></Team>
          ))}
        </div>
      </div>
    </section>
  );
}

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrophy, faBriefcase, faChartLine, faAward } from "@fortawesome/free-solid-svg-icons";

export function StatsSection() {
  const stats = [
    {
      icon: faTrophy,
      number: "3x",
      title: "Won Awards",
      desc: "Vestibulum ante ipsum",
    },
    {
      icon: faBriefcase,
      number: "6.5k",
      title: "Faucibus",
      desc: "Nullam quis ante",
    },
    {
      icon: faChartLine,
      number: "80k",
      title: "Mauris",
      desc: "Etiam sit amet orci",
    },
    {
      icon: faAward,
      number: "6x",
      title: "Phasellus",
      desc: "Vestibulum ante ipsum",
    },
  ];

  return (
    <section className="bg-[#f4f9ff] mt-16">
      <div className="max-w-7xl mx-auto px-6"  data-aos="fade-up"
            data-aos-delay="200">
        <div className="bg-white rounded-3xl shadow-lg p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            /* group—> child elements can react to hover */
            <div key={index} className="flex items-center space-x-4 group">
              {/* circular bg + icon */}
              <div
                className="
                  w-16 h-16 flex items-center justify-center rounded-full
                  bg-blue-100 text-blue-500
                  transition-colors duration-300
                  group-hover:bg-blue-500 group-hover:text-white
                "
              >
                <FontAwesomeIcon icon={item.icon} className="text-2xl" />
              </div>

              {/* text */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800">
                  {item.number} {item.title}
                </h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

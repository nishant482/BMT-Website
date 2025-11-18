'use client';

import { useState } from "react";
import { Dialog } from "@headlessui/react";
import Image from "next/image";

interface TeamMember {
  name: string;
  role: string;
  description: string;
  fullDetails: string;
  image: string;
  achievement: string;
}

const MeetOurFounders = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const team: TeamMember[] = [
    {
      name: "Aashish Arora",
      role: "CEO & Co-Founder",
      description: "Visionary leader with 15+ years in sustainable technology and electric vehicles.",
      fullDetails:
        "Mr. Aashish Arora is a seasoned entrepreneur with over 23 years of experience in the industry. His deep expertise, strategic vision and commitment to innovation have been instrumental in shaping BMT's growth and reputation as a trusted name in the manufacturing sector. Under his leadership, the company has consistently scaled new heights, delivering quality and reliability at every step. Aashish has spearheaded multiple electric mobility projects and is passionate about green energy. He believes in making sustainable transport accessible to all.",
      image: "/owner (1).jpeg",
      achievement: "23+ Years in Industry",
    },
    {
      name: "Vipin Arora",
      role: "COO & Co-Founder",
      description: "Expert engineer specializing in battery technology and electric motor systems.",
      fullDetails:
        "With a dynamic career spanning over 19 years, the co-founder and managing director of BMT brings a wealth of industry knowledge and leadership experience to the company. His hands-on approach, operational excellence and strong business acumen have played a pivotal role in driving BMT's consistent growth and operational strength. His vision continues to steer the company towards innovation, efficiency and long-term success. Vipin brings 12 years of expertise in electric power systems. He focuses on efficiency, performance, and cutting-edge engineering solutions.",
      image: "/owner (2).jpeg",
      achievement: "19+ Years of Excellence",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-indigo-900 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            Our Founders
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our
           Visionary Leaders
          </h2>
        </div>

        <div className="space-y-16">
          {team.map((member, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Image Section */}
              <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <div className="relative max-w-md mx-auto aspect-[3/4]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    className="rounded-2xl shadow-2xl object-contain"
                    fill
                    priority={index === 0}
                    onError={(e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        member.name
                      )}&size=400&background=6366f1&color=ffffff&bold=true`;
                    }}
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-4xl font-bold text-gray-900 mb-2">
                      {member.name}
                      <span className="block text-indigo-900">{member.role}</span>
                    </h3>
                  </div>

                  <div className="space-y-6 text-gray-600">
                    <p className="text-lg leading-relaxed">{member.description}</p>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <p className="text-lg leading-relaxed">
                        {member.fullDetails.length > 200
                          ? member.fullDetails.substring(0, 200) + "..."
                          : member.fullDetails}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedMember(member)}
                    className="bg-indigo-900 text-white px-6 py-3 rounded-lg hover:bg-indigo-800 transition-all duration-300 font-medium"
                  >
                    Read Full Biography
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedMember && (
        <Dialog
          open={!!selectedMember}
          onClose={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        >
          <Dialog.Panel className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto border border-gray-200">
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-2xl transition-colors duration-200 hover:scale-110 transform"
            >
              ×
            </button>

            <div className="flex flex-col items-center mb-6">
              <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-indigo-900 shadow-lg">
                <Image
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="object-contain"
                  fill
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      selectedMember.name
                    )}&size=400&background=6366f1&color=ffffff&bold=true`;
                  }}
                />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">
                {selectedMember.name}
                <span className="block text-indigo-600">{selectedMember.role}</span>
              </h3>
            </div>

            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed text-justify">{selectedMember.fullDetails}</p>
            </div>
          </Dialog.Panel>
        </Dialog>
      )}
    </section>
  );
};

export default MeetOurFounders;
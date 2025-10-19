import React from "react";

export default function About() {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">About This App</h2>
      <p>
        This app provides GPA, CGPA, and GPA prediction calculators for
        students. It contains grading system data for <strong>59 universities </strong>  
        across all provinces of Pakistan, making it easier for students to 
        calculate and predict their academic performance according to their 
        university's grading system.
      </p>
      <p>
        Simply select your university, choose the calculator type, and enter 
        your semester/course data to get accurate results. The app is designed 
        to be user-friendly and help students monitor and improve their academic journey.
      </p>
      <p className="text-center mt-4">
        <em>Developed by: Asadullah Magsi</em>
      </p>
    </div>
  );
}

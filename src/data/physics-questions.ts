import type { PhysicsQuestion } from "@/types/physics";

export const physicsQuestions: PhysicsQuestion[] = [
  {
    id: 1,
    question: "A ball starts to slide downward along a ramp with a height of 10 meters and an angle of 75 degrees at a speed of 4 meters per second. Find out the final velocity after leaving the incline.",
    parameters: {
      rampHeight: 10,
      rampAngle: 75,
      initialSpeed: 4,
      type: "ramp-velocity"
    },
    askFor: ["final velocity after ramp"]
  },
  {
    id: 2,
    question: "A ball is moving on a smooth surface at a speed of 5 meters per second. Then, it falls from the edge that is 10 meters above the ground. Find out the time taken for falling.",
    parameters: {
      initialSpeed: 5,
      dropHeight: 10,
      type: "projectile-time"
    },
    askFor: ["time for falling"]
  },
  {
    id: 3,
    question: "A ball starts to slide downward along a ramp with a height of 7.5 meters and an angle of 65 degrees at an initial speed of 2.5 meters per second. After leaving the incline, it keeps moving on a smooth surface for 2 seconds, and then it falls from the edge that is 5 meters above the ground. Finally, it lands on the ground. Find out the total horizontal displacement from its start point to its landing point.",
    parameters: {
      rampHeight: 7.5,
      rampAngle: 65,
      initialSpeed: 2.5,
      flatDistance: 2, // This represents 2 seconds of travel
      dropHeight: 5,
      type: "full-path"
    },
    askFor: ["total horizontal displacement"]
  },
  {
    id: 4,
    question: "A ball is thrown at an initial speed of 5 meters per second with an angle of 45 degrees. Find out the horizontal displacement and its maximum height during the motion.",
    parameters: {
      initialSpeed: 5,
      throwAngle: 45,
      type: "projectile-motion"
    },
    askFor: ["horizontal displacement", "maximum height"]
  },
  {
    id: 5,
    question: "A ball starts to slide downward along a ramp with a height of 5 meters and an angle of 60 degrees at an initial speed of 3 meters per second. After leaving the incline, it keeps moving on the smooth ground for 3 seconds. Then, it moves upward along an incline with an angle of 30 degrees. After doing a projectile motion, it finally lands on the ground. Find out the displacement from the start point to landing point.",
    parameters: {
      rampHeight: 5,
      rampAngle: 60,
      initialSpeed: 3,
      flatDistance: 3, // 3 seconds of travel
      secondRampAngle: 30,
      type: "ramp-uphill"
    },
    askFor: ["displacement from start to landing"]
  },
  {
    id: 6,
    question: "Build your own combination tracks within a given area which allows a ball to fall into a bucket after moving along the tracks from static state.",
    parameters: {
      type: "custom"
    },
    askFor: ["custom track design"]
  },
  {
    id: 7,
    question: "A ball starts to slide downward along a ramp with a height of 10 meters and an angle of 60 degrees at an initial speed of 5 meters per second. After leaving the incline, it keeps moving on a smooth surface for 10 meters, and then it falls from the edge that is 10 meters above the ground. Finally, it lands on the ground. Find out the total horizontal displacement from its start point to its landing point.",
    parameters: {
      rampHeight: 10,
      rampAngle: 60,
      initialSpeed: 5,
      flatDistance: 10,
      dropHeight: 10,
      type: "full-path"
    },
    askFor: ["total horizontal displacement"]
  },
  {
    id: 8,
    question: "A ball starts to slide downward along a ramp with a height of 3 meters and an angle of 60 degrees at an initial speed of 3 meters per second. After leaving the incline, it keeps moving on a smooth surface for 5 meters, and then it falls from the edge that is 4 meters above the ground. Finally, it lands on the ground. Find out the total horizontal displacement from its start point to its landing point.",
    parameters: {
      rampHeight: 3,
      rampAngle: 60,
      initialSpeed: 3,
      flatDistance: 5,
      dropHeight: 4,
      type: "full-path"
    },
    askFor: ["total horizontal displacement"]
  },
  {
    id: 9,
    question: "A ball starts to slide downward along a ramp with a height of 6 meters and an angle of 60 degrees at an initial speed of 4 meters per second. After leaving the incline, it keeps moving on the smooth ground for 3 meters. Then, it moves upward along an incline with an angle of 45 degrees and a height of 3 meters. After doing a projectile motion, it finally lands on the ground. Find out the displacement from the start point to landing point.",
    parameters: {
      rampHeight: 6,
      rampAngle: 60,
      initialSpeed: 4,
      flatDistance: 3,
      secondRampAngle: 45,
      secondRampHeight: 3,
      type: "ramp-uphill-complex"
    },
    askFor: ["displacement from start to landing"]
  },
  {
    id: 10,
    question: "A ball starts to slide downward along a ramp with a height of 10 meters and an angle of 45 degrees at an initial speed of 3 meters per second. After leaving the incline, it keeps moving on the smooth ground for 5 meters. Then, it moves upward along an incline with an angle of 60 degrees and a height of 2 meters. After doing a projectile motion, it finally lands on the ground. Find out the displacement from the start point to landing point.",
    parameters: {
      rampHeight: 10,
      rampAngle: 45,
      initialSpeed: 3,
      flatDistance: 5,
      secondRampAngle: 60,
      secondRampHeight: 2,
      type: "ramp-uphill-complex"
    },
    askFor: ["displacement from start to landing"]
  }
];

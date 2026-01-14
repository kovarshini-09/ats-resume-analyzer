import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.model.js';
import Job from './models/Job.model.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ats_resume_analyzer';

const sampleJobs = [
  {
    title: 'Frontend Developer',
    description: `We are looking for an experienced Frontend Developer to join our team.

Requirements:
- Strong proficiency in JavaScript, React, and TypeScript
- Experience with Redux for state management
- Knowledge of HTML5, CSS3, and modern CSS frameworks
- Experience with testing frameworks like Jest
- Understanding of RESTful APIs
- Familiarity with Git version control
- Experience with responsive design
- Knowledge of build tools like Webpack or Vite

Nice to have:
- Experience with Next.js
- Knowledge of GraphQL
- Experience with Docker
- Understanding of CI/CD pipelines`,
    requiredSkills: ['javascript', 'react', 'typescript', 'redux', 'html', 'css', 'jest'],
    preferredSkills: ['next.js', 'graphql', 'docker'],
    experience: { min: 2, max: 5 },
    education: ["Bachelor's in Computer Science"]
  },
  {
    title: 'Backend Developer',
    description: `Join our backend team to build scalable server-side applications.

Requirements:
- Strong proficiency in Node.js and Express
- Experience with MongoDB and SQL databases
- Knowledge of RESTful API design
- Understanding of authentication and authorization (JWT)
- Experience with Git
- Knowledge of cloud services (AWS preferred)
- Understanding of microservices architecture

Nice to have:
- Experience with Docker and Kubernetes
- Knowledge of GraphQL
- Experience with Redis
- Understanding of message queues`,
    requiredSkills: ['node.js', 'express', 'mongodb', 'sql', 'jwt', 'aws'],
    preferredSkills: ['docker', 'kubernetes', 'graphql', 'redis'],
    experience: { min: 3, max: 7 },
    education: ["Bachelor's in Computer Science", "Master's Degree"]
  },
  {
    title: 'Full Stack Developer',
    description: `We need a Full Stack Developer to work on both frontend and backend.

Requirements:
- Proficiency in JavaScript/TypeScript
- Experience with React and Node.js
- Knowledge of MongoDB and SQL
- Understanding of RESTful APIs
- Experience with Git
- Knowledge of HTML, CSS, and modern frameworks
- Understanding of authentication systems

Nice to have:
- Experience with Next.js
- Knowledge of GraphQL
- Experience with AWS
- Understanding of Docker`,
    requiredSkills: ['javascript', 'react', 'node.js', 'mongodb', 'sql', 'html', 'css'],
    preferredSkills: ['next.js', 'graphql', 'aws', 'docker'],
    experience: { min: 2, max: 6 },
    education: ["Bachelor's in Computer Science"]
  },
  {
    title: 'DevOps Engineer',
    description: `Looking for a DevOps Engineer to manage our infrastructure.

Requirements:
- Experience with Docker and containerization
- Knowledge of Kubernetes
- Experience with CI/CD pipelines
- Knowledge of cloud platforms (AWS, Azure, or GCP)
- Experience with infrastructure as code (Terraform, CloudFormation)
- Understanding of monitoring and logging tools
- Experience with Git

Nice to have:
- Knowledge of Ansible
- Experience with Jenkins or GitHub Actions
- Understanding of microservices`,
    requiredSkills: ['docker', 'kubernetes', 'ci/cd', 'aws', 'git'],
    preferredSkills: ['terraform', 'ansible', 'jenkins'],
    experience: { min: 3, max: 8 },
    education: ["Bachelor's in Computer Science", "Master's Degree"]
  }
];

const seedData = async () => {
  try {
    // Connect to MongoDB
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🔄 Clearing existing data...');
    await User.deleteMany({});
    await Job.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create Admin User
    console.log('🔄 Creating admin user...');
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin'
    });
    console.log('✅ Created admin user:', admin.email);

    // Create Recruiter User
    console.log('🔄 Creating recruiter user...');
    const recruiterPassword = await bcrypt.hash('recruiter123', 10);
    const recruiter = await User.create({
      name: 'Recruiter User',
      email: 'recruiter@example.com',
      password: recruiterPassword,
      role: 'recruiter'
    });
    console.log('✅ Created recruiter user:', recruiter.email);

    // Create Regular User
    console.log('🔄 Creating regular user...');
    const userPassword = await bcrypt.hash('user123', 10);
    const user = await User.create({
      name: 'Test User',
      email: 'user@example.com',
      password: userPassword,
      role: 'user'
    });
    console.log('✅ Created regular user:', user.email);

    // Create Sample Jobs
    console.log('🔄 Creating sample jobs...');
    const jobs = await Job.insertMany(
      sampleJobs.map(job => ({
        ...job,
        uploadedBy: recruiter._id,
        keywords: extractKeywordsFromText(job.description),
        createdAt: new Date()
      }))
    );
    console.log(`✅ Created ${jobs.length} sample jobs`);

    console.log('\n🎉 Seed data created successfully!\n');
    console.log('📋 Test Credentials:');
    console.log('Admin:');
    console.log('  Email: admin@example.com');
    console.log('  Password: admin123\n');
    console.log('Recruiter:');
    console.log('  Email: recruiter@example.com');
    console.log('  Password: recruiter123\n');
    console.log('User:');
    console.log('  Email: user@example.com');
    console.log('  Password: user123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

// Simple keyword extraction for seed data
const extractKeywordsFromText = (text) => {
  const commonKeywords = [
    'javascript', 'typescript', 'react', 'vue', 'angular', 'node', 'express',
    'python', 'django', 'flask', 'java', 'spring', 'c++', 'c#', 'php',
    'sql', 'mongodb', 'postgresql', 'mysql', 'redis',
    'aws', 'azure', 'docker', 'kubernetes', 'git', 'ci/cd',
    'redux', 'jest', 'testing', 'agile', 'scrum', 'html', 'css',
    'graphql', 'rest', 'api', 'jwt', 'authentication', 'next.js',
    'terraform', 'ansible', 'jenkins', 'github actions'
  ];
  
  const textLower = text.toLowerCase();
  return commonKeywords.filter(keyword => textLower.includes(keyword));
};

seedData();


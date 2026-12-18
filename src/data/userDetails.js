const PROFILE_BY_USER_ID = {
  1: { phone: '+1-202-555-0101', dateOfBirth: '1996-04-12', city: 'Austin', state: 'Texas', country: 'United States', postalCode: '73301', fatherName: 'Robert Johnson', motherName: 'Linda Johnson', occupation: 'Product Designer' },
  2: { phone: '+1-202-555-0102', dateOfBirth: '1994-09-23', city: 'Seattle', state: 'Washington', country: 'United States', postalCode: '98101', fatherName: 'Michael Smith', motherName: 'Karen Smith', occupation: 'Backend Engineer' },
  3: { phone: '+91-98250-10003', dateOfBirth: '1997-01-15', city: 'Ahmedabad', state: 'Gujarat', country: 'India', postalCode: '380001', fatherName: 'Mahesh Patel', motherName: 'Bhavna Patel', occupation: 'Data Analyst' },
  4: { phone: '+91-98110-10004', dateOfBirth: '1998-06-18', city: 'Chandigarh', state: 'Chandigarh', country: 'India', postalCode: '160017', fatherName: 'Rajesh Dhiman', motherName: 'Sunita Dhiman', occupation: 'Software Engineer' },
  5: { phone: '+91-98110-10005', dateOfBirth: '1999-03-09', city: 'Ambala', state: 'Haryana', country: 'India', postalCode: '134003', fatherName: 'Suresh Dhiman', motherName: 'Meena Dhiman', occupation: 'Bank Officer (PNB)' },
  6: { phone: '+82-10-5550-0106', dateOfBirth: '1995-11-02', city: 'Seoul', state: 'Seoul', country: 'South Korea', postalCode: '04524', fatherName: 'Min-ho Kim', motherName: 'Ji-hye Kim', occupation: 'Cloud Architect' },
  7: { phone: '+34-600-555-107', dateOfBirth: '1996-07-28', city: 'Madrid', state: 'Community of Madrid', country: 'Spain', postalCode: '28001', fatherName: 'Carlos Garcia', motherName: 'Elena Garcia', occupation: 'Marketing Lead' },
  8: { phone: '+971-50-555-0108', dateOfBirth: '1997-12-05', city: 'Dubai', state: 'Dubai', country: 'United Arab Emirates', postalCode: '00000', fatherName: 'Tariq Ahmed', motherName: 'Nadia Ahmed', occupation: 'UX Researcher' },
  9: { phone: '+44-7700-900109', dateOfBirth: '1993-05-19', city: 'Manchester', state: 'Greater Manchester', country: 'United Kingdom', postalCode: 'M1 1AE', fatherName: 'Arthur Wilson', motherName: 'Margaret Wilson', occupation: 'DevOps Engineer' },
  10: { phone: '+81-90-5550-0110', dateOfBirth: '1998-02-14', city: 'Osaka', state: 'Osaka Prefecture', country: 'Japan', postalCode: '530-0001', fatherName: 'Kenji Suzuki', motherName: 'Yumi Suzuki', occupation: 'Frontend Developer' },
};

const REGIONAL_TEMPLATES = [
  { city: 'Bengaluru', state: 'Karnataka', country: 'India', postalCode: '560001', dial: '+91-98450' },
  { city: 'Mumbai', state: 'Maharashtra', country: 'India', postalCode: '400001', dial: '+91-98200' },
  { city: 'New Delhi', state: 'Delhi', country: 'India', postalCode: '110001', dial: '+91-98100' },
  { city: 'Chennai', state: 'Tamil Nadu', country: 'India', postalCode: '600001', dial: '+91-98400' },
  { city: 'Chicago', state: 'Illinois', country: 'United States', postalCode: '60601', dial: '+1-312-555' },
  { city: 'Toronto', state: 'Ontario', country: 'Canada', postalCode: 'M5H 2N2', dial: '+1-416-555' },
  { city: 'London', state: 'Greater London', country: 'United Kingdom', postalCode: 'SW1A 1AA', dial: '+44-7700' },
  { city: 'Berlin', state: 'Berlin', country: 'Germany', postalCode: '10115', dial: '+49-151-555' },
];

const OCCUPATIONS = [
  'Software Developer',
  'QA Engineer',
  'Business Analyst',
  'Product Manager',
  'Financial Advisor',
  'Operations Specialist',
  'UI Designer',
  'Systems Administrator',
];

/**
 * Builds complete user details (location, parents, contact, occupation) for a given base user.
 * @param {{ id: number, name: string, email: string }} user
 */
export function buildUserDetails(user) {
  const custom = PROFILE_BY_USER_ID[user.id];
  if (custom) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      ...custom,
      parentsName: `${custom.fatherName} & ${custom.motherName}`,
    };
  }

  const region = REGIONAL_TEMPLATES[user.id % REGIONAL_TEMPLATES.length];
  const surname = user.name.split(' ').slice(1).join(' ') || 'Family';
  const fatherName = `David ${surname}`;
  const motherName = `Anita ${surname}`;
  const year = 1990 + (user.id % 11);
  const month = String((user.id % 12) + 1).padStart(2, '0');
  const day = String(((user.id * 3) % 27) + 1).padStart(2, '0');
  const suffix = String(1000 + user.id).slice(-4);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: `${region.dial}-${suffix}`,
    dateOfBirth: `${year}-${month}-${day}`,
    city: region.city,
    state: region.state,
    country: region.country,
    postalCode: region.postalCode,
    fatherName,
    motherName,
    parentsName: `${fatherName} & ${motherName}`,
    occupation: OCCUPATIONS[user.id % OCCUPATIONS.length],
  };
}

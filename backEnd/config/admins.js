// backEnd/config/admins.js
// ─────────────────────────────────────────────────────────────────────────────
// The ONLY 4 admin accounts allowed in this system.
//
// HOW TO CHANGE AN ADMIN (e.g. swap email or password):
//   Step 1 — Edit the record below (name / email / password)
//   Step 2 — If that email already exists in MongoDB, delete it manually:
//            MongoDB Compass → your DB → users collection → find + delete
//   Step 3 — Run:  npm run seed:admins
//            The script will insert the updated record with a fresh hashed password.
//
// HOW TO ADD OR REMOVE AN ADMIN:
//   - Add a new object to this array, then run:  npm run seed:admins
//   - To remove: delete the object from here AND delete the document from MongoDB manually.
//
// Passwords here are PLAIN TEXT — seedAdmins.js hashes them with bcrypt before saving.
// ─────────────────────────────────────────────────────────────────────────────

module.exports = [
  {
    name:     'noor mahammad',
    email:    'noor@paruluniversity.ac.in',
    password: 'noor mahammad',
    role:     'admin'
  },
  {
    name:     'john',
    email:    'md@paruluniversity.ac.in',
    password: 'john',
    role:     'admin'
  },
  {
    name:     'sayed',
    email:    'sayed@paruluniversity.ac.in',
    password: 'sayed',
    role:     'admin'
  },
  {
    name:     'md',
    email:    'john@paruluniversity.ac.in',
    password: 'md',
    role:     'admin'
  }
];
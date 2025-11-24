const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters']
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email'
      ]
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 6,
      select: false
    },
    role: {
      type: String,
      enum: ['admin', 'buyer', 'vendor'],
      required: [true, 'Please select a role']
    },
    company: {
      type: String,
      required: [
        function() { return this.role === 'vendor' || this.role === 'buyer'; },
        'Company name is required for vendors and buyers'
      ]
    },
    phone: {
      type: String,
      required: [
        function() { return this.role === 'vendor' || this.role === 'buyer'; },
        'Phone number is required for vendors and buyers'
      ]
    },
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      postalCode: String
    },
    // Vendor specific fields
    vendorInfo: {
      companyRegistrationNumber: String,
      taxId: String,
      website: String,
      businessType: {
        type: String,
        enum: ['manufacturer', 'distributor', 'wholesaler', 'retailer', 'service', 'other']
      },
      yearsInBusiness: Number,
      certifications: [String],
      complianceDocuments: [
        {
          name: String,
          fileUrl: String,
          expiryDate: Date,
          status: {
            type: String,
            enum: ['pending', 'approved', 'rejected', 'expired'],
            default: 'pending'
          }
        }
      ],
      overallScore: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      isApproved: {
        type: Boolean,
        default: false
      },
      rejectionReason: String
    },
    // Buyer specific fields
    buyerInfo: {
      department: String,
      position: String,
      approvalLimit: {
        type: Number,
        default: 10000 // Default approval limit in currency
      }
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    lastLogin: Date,
    isActive: {
      type: Boolean,
      default: true
    },
    profilePicture: String,
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Encrypt password using bcrypt
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Sign JWT and return
userSchema.methods.getSignedJwtToken = function() {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);

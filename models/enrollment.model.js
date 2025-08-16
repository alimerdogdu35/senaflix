const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const enrollmentSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  movieId: {
    type: Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});


enrollmentSchema.index({ userId: 1, movieId: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);

import mongoose from 'mongoose';
const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: Number,
  genre: String,
  director: String,
  description: String,
  color: { type: String, default: '#7c3aed' },
  ratingSum: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 }
}, { timestamps: true });
movieSchema.virtual('rating').get(function () {
  return this.ratingCount ? +(this.ratingSum / this.ratingCount).toFixed(1) : 0;
});
movieSchema.set('toJSON', { virtuals: true });
export default mongoose.model('Movie', movieSchema);

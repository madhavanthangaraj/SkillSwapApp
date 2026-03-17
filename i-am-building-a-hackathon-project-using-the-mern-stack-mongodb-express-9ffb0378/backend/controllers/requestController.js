const ExchangeRequest = require('../models/ExchangeRequest');

// @desc Send exchange request
const sendRequest = async (req, res) => {
  try {
    const request = await ExchangeRequest.create({
      ...req.body,
      fromUser: req.user._id,
    });
    const populated = await request.populate(['fromUser', 'toUser']);
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get requests for current user
const getRequests = async (req, res) => {
  try {
    const sent = await ExchangeRequest.find({ fromUser: req.user._id }).populate('fromUser toUser');
    const received = await ExchangeRequest.find({ toUser: req.user._id }).populate('fromUser toUser');
    res.json({ sent, received });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update request status (accept/reject)
const updateRequest = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.toUser.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    request.status = req.body.status;
    await request.save();
    const populated = await request.populate(['fromUser', 'toUser']);
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendRequest, getRequests, updateRequest };

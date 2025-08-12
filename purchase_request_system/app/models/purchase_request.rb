class PurchaseRequest < ApplicationRecord
  belongs_to :user
  belongs_to :approved_by, class_name: 'User', optional: true

  validates :title, presence: true
  validates :amount, presence: true, numericality: { greater_than: 0 }
  validates :requested_at, presence: true

  enum status: { pending: 0, approved: 1, rejected: 2 }

  scope :recent, -> { order(created_at: :desc) }
end

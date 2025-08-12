class User < ApplicationRecord
  has_many :purchase_requests, dependent: :destroy
  has_many :approved_requests, class_name: 'PurchaseRequest', foreign_key: 'approved_by_id'

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true

  enum role: { employee: 0, manager: 1, admin: 2 }
end

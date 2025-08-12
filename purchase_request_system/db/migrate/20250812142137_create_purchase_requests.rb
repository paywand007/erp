class CreatePurchaseRequests < ActiveRecord::Migration[7.1]
  def change
    create_table :purchase_requests do |t|
      t.string :title, null: false
      t.text :description
      t.decimal :amount, precision: 10, scale: 2, null: false
      t.integer :status, default: 0
      t.references :user, null: false, foreign_key: true
      t.datetime :requested_at, null: false
      t.datetime :approved_at
      t.references :approved_by, null: true, foreign_key: { to_table: :users }

      t.timestamps
    end
  end
end

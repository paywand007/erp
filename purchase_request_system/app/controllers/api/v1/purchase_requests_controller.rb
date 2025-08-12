class Api::V1::PurchaseRequestsController < ApplicationController
  before_action :set_purchase_request, only: [:show, :update, :destroy, :approve, :reject]

  def index
    @purchase_requests = PurchaseRequest.includes(:user, :approved_by).recent
    render json: @purchase_requests, include: [:user, :approved_by]
  end

  def show
    render json: @purchase_request, include: [:user, :approved_by]
  end

  def create
    @purchase_request = PurchaseRequest.new(purchase_request_params)
    @purchase_request.requested_at = Time.current

    if @purchase_request.save
      render json: @purchase_request, status: :created, include: [:user]
    else
      render json: @purchase_request.errors, status: :unprocessable_entity
    end
  end

  def update
    if @purchase_request.update(purchase_request_params)
      render json: @purchase_request, include: [:user, :approved_by]
    else
      render json: @purchase_request.errors, status: :unprocessable_entity
    end
  end

  def destroy
    @purchase_request.destroy
    head :no_content
  end

  def approve
    @purchase_request.update!(
      status: :approved,
      approved_at: Time.current,
      approved_by_id: params[:approved_by_id]
    )
    render json: @purchase_request, include: [:user, :approved_by]
  end

  def reject
    @purchase_request.update!(
      status: :rejected,
      approved_by_id: params[:approved_by_id]
    )
    render json: @purchase_request, include: [:user, :approved_by]
  end

  private

  def set_purchase_request
    @purchase_request = PurchaseRequest.find(params[:id])
  end

  def purchase_request_params
    params.require(:purchase_request).permit(:title, :description, :amount, :user_id)
  end
end

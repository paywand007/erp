Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :users
      resources :purchase_requests do
        member do
          patch :approve
          patch :reject
        end
      end
    end
  end
end

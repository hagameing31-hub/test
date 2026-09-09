<?php include __DIR__ . '/layouts/header.php'; ?>

        <div class="position-relative min-vh-100 overflow-hidden" style="height: 500px; background: linear-gradient(to bottom, var(--bs-primary) 0%,  transparent 100%);">
          <div
            class="position-absolute start-50"
            style="
              top:0;
              width:50%;
              aspect-ratio:1/1;
              transform:translate(-50%,-50%);
              background:url('https://unikorn.vn/trongdong.svg') center/contain no-repeat;
              opacity:0.06;
              animation:spinSlow 300s linear infinite;
            ">
          </div>
        </div>


<style>@keyframes spinSlow {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}
</style>

        <div class="pc-containerss">
            <div class="pc-content">
                <div style="height: 100px;"></div>
                <div class="container-xl">
                    <div class="position-relative rounded-4" style="height: 300px; background-image: linear-gradient(
                            to bottom right,
                            #a4c5fc 0%,
                            #dee9f9 45%,
                            #f4f7fb 100%
                        );">
                        <button class="btn btn-light px-3 position-absolute bottom-0 end-0 m-3 fw-semibold" style="background-color: #e1e7ef; color: hsl(215 25% 20%)">
                            <i class="fad fa-camera fs-5 text-muted"></i> Thêm ảnh bìa
                        </button>
                    </div>
                    <div class="mb-5">
                        <div class="container">
                            <div class="d-flex align-items-end justify-content-between">
                                <div class="d-flex align-items-end gap-3">
                                    <div class="position-relative ms-3" style="margin-top: -80px;">
                                        <img src="https://scontent.fdad3-6.fna.fbcdn.net/v/t1.30497-1/453178253_471506465671661_2781666950760530985_n.png?stp=dst-png_s200x200&_nc_cat=1&ccb=1-7&_nc_sid=136b72&_nc_eui2=AeGAEPno5oPEubvMB4gTq-iGWt9TLzuBU1Ba31MvO4FTUB3MtOxTTw0yQRqOeXc390iUfspfsVJ1weWHKzx3Vbv6&_nc_ohc=c3BZtqhcEDsQ7kNvwFKsKeY&_nc_oc=AdlA8qtbqZBlgXhwtsvJ5z4Pz_Iww408lPOcd9oXyCFZfPuY1cAVEcarhIsX9jb87xNYod3ZAn4XmEFv3-Jm-oNG&_nc_zt=24&_nc_ht=scontent.fdad3-6.fna&oh=00_AfmNViMF2KqnMFFGmNmBpKoEID_DcyQF9zsd64NxIlw6yA&oe=6970943A"
                                            class="rounded-circle border border-3 border-white shadow"
                                            width="168" height="168">
                                        <div class="position-absolute bottom-0 end-0 bg-light shadow-sm rounded-circle d-flex align-items-center justify-content-center" 
                                            style="width: 36px; height: 36px; cursor: pointer;">
                                            <i class="fad fa-camera text-muted"></i>
                                        </div>
                                    </div>
                                    
                                    <!-- Name and Info -->
                                    <div class="pb-3">
                                        <h1 class="fw-bold mb-1" style="font-size: 32px;">Nguyễn Duy Hoàng</h1>
                                        <div class="">
                                            <span class="fw-medium">
                                                <span class="fw-bold">0</span>
                                                <span class="text-muted">Sản phẩm</span>
                                            </span> 
                                            <span class="mx-2 text-muted f-20">•</span>
                                            <span class="fw-medium">
                                                <span class="fw-bold">0.0 <i class="fas fa-star text-warning f-10"></i></span>
                                                <span class="text-muted">Đánh giá</span>
                                            </span> 
                                        </div>
                                    </div>
                                </div>
                                <style>
                                    .dropdown-toggle::after {
                                        display: none;
                                    }
                                </style>
                                
                                <!-- Right: Action Buttons -->
                                <div class="d-flex gap-2 pb-3">
                                    <button class="btn btn-light px-3 rounded-3" style="background-color: #e1e7ef; color: hsl(215 25% 20%)">
                                        <i class="fad fa-pencil fs-5 text-muted"></i> 
                                        <span class="fw-semibold">Chỉnh sửa trang cá nhân</span>
                                    </button>
                                    <div class="dropdown">
                                        <button class="btn avtar avtar-s btn-light dropdown-toggle" type="button" data-bs-toggle="dropdown" style="background-color: #e1e7ef; color: hsl(215 25% 20%)">
                                            <i class="fas fa-ellipsis-h fs-5 text-muted"></i>
                                        </button>
                                        <ul class="dropdown-menu dropdown-menu-dark">
                                            <li><a class="dropdown-item" href="#"><i class="bi bi-search"></i> Tìm kiếm</a></li>
                                            <li><a class="dropdown-item" href="#"><i class="bi bi-archive"></i> Lưu trữ</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Navigation Tabs -->
                            <ul class="nav nav-tabs border-0 mt-3">
                                <li class="nav-item">
                                    <a class="nav-link active text-primary fw-semibold border-0 border-bottom border-3 border-primary" href="#">
                                        <i class="fad fa-id-card text-primary f-14"></i>
                                        Giới thiệu
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link text-secondary fw-semibold border-0" href="#">
                                        <i class="far fa-shop text-muted f-14"></i>
                                        Cửa hàng
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link text-secondary fw-semibold border-0" href="#">
                                        <i class="far fa-star text-muted f-14"></i>
                                        Đánh giá
                                    </a>
                                </li>
                                <li class="nav-item dropdown" hidden>
                                    <a class="nav-link dropdown-toggle text-secondary fw-semibold border-0" href="#" data-bs-toggle="dropdown">
                                        Xem thêm
                                    </a>
                                    <ul class="dropdown-menu dropdown-menu-dark">
                                        <li><a class="dropdown-item" href="#">Video</a></li>
                                        <li><a class="dropdown-item" href="#">Sự kiện</a></li>
                                    </ul>
                                </li>
                                <li class="nav-item ms-auto">
                                    <a class="nav-link text-secondary border-0" href="#">
                                        <i class="bi bi-three-dots"></i>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="row justify-content-center g-3">
                        <!-- CỘT TRÁI -->
                        <div class="col-12 col-lg-4">

                            <!-- Chi tiết -->
                            <div class="card mb-3">
                                <div class="card-body">
                                    <h6 class="fw-bold">Chi tiết</h6>

                                    <div class="d-flex align-items-center gap-2 mb-2">
                                        <div class="avtar avtar-xs avtar-secondary">
                                            <i class="far fa-calendar fs-5 text-muted"></i>
                                        </div>
                                        <span>Tham gia vào Tháng 12 năm 2025</span>
                                    </div>

                                    <button class="btn btn-link-secondary w-100 text-start">
                                        <i class="far fa-ellipsis-h me-2"></i>
                                        Xem thông tin giới thiệu của bạn
                                    </button>
                                </div>
                            </div>

                            <!-- Ảnh -->
                            <div class="card mb-3">
                                <div class="card-body">
                                    <h6 class="fw-bold">Ảnh</h6>
                                    <div class="text-muted">Chưa có ảnh nào</div>
                                </div>
                            </div>

                            <!-- Bạn bè -->
                            <div class="card">
                                <div class="card-body">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <h6 class="fw-bold mb-0">Bạn bè</h6>
                                        <a href="#" class="small">Xem tất cả</a>
                                    </div>
                                    <div class="text-muted">0 người bạn</div>
                                    <div class="text-muted">Chưa có bạn bè</div>
                                </div>
                            </div>

                        </div>

                        <!-- CỘT PHẢI -->
                        <div class="col-12 col-lg-8">

                            <!-- Tạo bài viết -->
                            <div class="card mb-3">
                                <div class="card-body">

                                    <div class="d-flex align-items-center gap-2 mb-3">
                                        <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                            style="width:40px;height:40px;">
                                            N
                                        </div>
                                        <input type="text"
                                            class="form-control rounded-pill"
                                            placeholder="Bạn đang nghĩ gì?">
                                    </div>

                                    <div class="d-flex justify-content-between">
                                        <button class="btn btn-light w-100 me-1">
                                            <i class="far fa-video text-danger me-1"></i>
                                            Video trực tiếp
                                        </button>
                                        <button class="btn btn-light w-100 mx-1">
                                            <i class="far fa-image text-success me-1"></i>
                                            Ảnh/Video
                                        </button>
                                        <button class="btn btn-light w-100 ms-1">
                                            <i class="far fa-smile text-warning me-1"></i>
                                            Cảm xúc
                                        </button>
                                    </div>

                                </div>
                            </div>

                            <!-- Chưa có bài viết -->
                            <div class="card">
                                <div class="card-body text-center py-5">
                                    <div class="mb-2">
                                        <i class="far fa-file-alt fa-2x text-muted"></i>
                                    </div>
                                    <div class="text-muted">Chưa có bài viết nào</div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </div>
        
<?php include __DIR__ . '/layouts/footer.php'; ?>

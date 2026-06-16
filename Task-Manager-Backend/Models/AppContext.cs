using Microsoft.EntityFrameworkCore;
namespace Task_Manager.Models
{
  public class AppDBContext:DbContext
  {
    public AppDBContext(DbContextOptions<AppDBContext> options) :base(options){ }
    public DbSet<TaskToDo> Tasks { get; set; }
    public DbSet<Status> Status { get; set; }
    public DbSet<priority> priority { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
      base.OnModelCreating(modelBuilder);

      modelBuilder.Entity<Status>().HasData(
          new Status { Id = 1, Name = "Pending" },
          new Status { Id = 2, Name = "In Progress" },
          new Status { Id = 3, Name = "Completed" }
      );

      modelBuilder.Entity<priority>().HasData(
          new priority { Id = 1, Name = "Low" },
          new priority { Id = 2, Name = "Medium" },
          new priority { Id = 3, Name = "High" }
      );
    }
  }
}
